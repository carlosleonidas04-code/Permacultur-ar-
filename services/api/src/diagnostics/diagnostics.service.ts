import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import {
  DiagnosticRow,
  diagnosticTemplates,
  diagnostics,
  places,
  territoryProfiles
} from '../db/schema';
import {
  calcularPuntajes,
  recomendarRutas,
  senalesRecomendacion,
  VERSION_MOTOR,
  RutaCandidata,
  Respuestas
} from '../engine/engine';
import { CreateDiagnosticDto, SubmitDiagnosticDto } from './dto/diagnostics.dto';

// Territorio de referencia del piloto (San Juan) mientras no haya lugar asociado.
const TERRITORIO_FALLBACK = 'provincia-san-juan';

interface PreguntaTemplate {
  key: string;
  label: string;
  options: string[];
}

@Injectable()
export class DiagnosticsService {
  constructor(private readonly database: DatabaseService) {}

  async listTemplates() {
    return this.database.db.select().from(diagnosticTemplates);
  }

  async create(userId: string, dto: CreateDiagnosticDto): Promise<DiagnosticRow> {
    const [template] = await this.database.db
      .select()
      .from(diagnosticTemplates)
      .where(eq(diagnosticTemplates.id, dto.templateId))
      .limit(1);
    if (!template) {
      throw new NotFoundException('Plantilla de diagnóstico inexistente.');
    }

    if (dto.placeId) {
      const [place] = await this.database.db
        .select()
        .from(places)
        .where(eq(places.id, dto.placeId))
        .limit(1);
      if (!place) throw new NotFoundException('Lugar inexistente.');
      if (place.ownerId !== userId) {
        throw new ForbiddenException('El lugar pertenece a otra cuenta.');
      }
    }

    const [row] = await this.database.db
      .insert(diagnostics)
      .values({
        userId,
        placeId: dto.placeId ?? null,
        templateId: dto.templateId
      })
      .returning();
    return row;
  }

  async submit(
    userId: string,
    diagnosticId: string,
    dto: SubmitDiagnosticDto
  ): Promise<DiagnosticRow> {
    const diagnostico = await this.getOwned(userId, diagnosticId);
    if (diagnostico.status === 'submitted') {
      throw new ForbiddenException('El diagnóstico ya fue enviado.');
    }

    const [template] = await this.database.db
      .select()
      .from(diagnosticTemplates)
      .where(eq(diagnosticTemplates.id, diagnostico.templateId))
      .limit(1);
    if (!template) {
      throw new NotFoundException('Plantilla de diagnóstico inexistente.');
    }

    this.validarRespuestas((template.questions as PreguntaTemplate[]) ?? [], dto.answers);

    const tags = await this.tagsTerritorio(diagnostico.placeId);
    const puntajes = calcularPuntajes(dto.answers, tags);

    // Rutas activas como candidatas; el orden y las razones las da el motor,
    // con las señales de las 4 reglas de recomendación nominadas (v1.1).
    const rutas = await this.rutasCandidatas();
    const senales = senalesRecomendacion(dto.answers, tags, rutas);
    const prioridad = dto.answers['priorities'];
    const recomendadas = recomendarRutas(
      puntajes.puntajes,
      rutas,
      prioridad ? [prioridad] : [],
      senales
    );

    // Trazabilidad (regla del doc): el snapshot guarda la versión del motor.
    const [row] = await this.database.db
      .update(diagnostics)
      .set({
        answers: dto.answers,
        status: 'submitted',
        submittedAt: new Date(),
        result: { motorVersion: VERSION_MOTOR, ...puntajes, rutasRecomendadas: recomendadas }
      })
      .where(eq(diagnostics.id, diagnosticId))
      .returning();
    return row;
  }

  async result(userId: string, diagnosticId: string) {
    const diagnostico = await this.getOwned(userId, diagnosticId);
    if (diagnostico.status !== 'submitted' || !diagnostico.result) {
      throw new NotFoundException('El diagnóstico todavía no tiene resultado.');
    }
    return diagnostico.result;
  }

  private async getOwned(userId: string, diagnosticId: string): Promise<DiagnosticRow> {
    const [row] = await this.database.db
      .select()
      .from(diagnostics)
      .where(and(eq(diagnostics.id, diagnosticId), eq(diagnostics.userId, userId)))
      .limit(1);
    if (!row) {
      throw new NotFoundException('Diagnóstico inexistente.');
    }
    return row;
  }

  private validarRespuestas(preguntas: PreguntaTemplate[], respuestas: Respuestas): void {
    const faltantes = preguntas.filter((p) => !respuestas[p.key]);
    if (faltantes.length > 0) {
      throw new BadRequestException(
        `Faltan respuestas obligatorias: ${faltantes.map((p) => p.key).join(', ')}.`
      );
    }
    const clavesValidas = new Set(preguntas.map((p) => p.key));
    for (const clave of Object.keys(respuestas)) {
      if (!clavesValidas.has(clave)) {
        throw new BadRequestException(`Pregunta desconocida: ${clave}.`);
      }
    }
  }

  /** Etiquetas territoriales del lugar asociado; fallback San Juan. */
  private async tagsTerritorio(placeId: string | null): Promise<string[]> {
    let slug = TERRITORIO_FALLBACK;
    if (placeId) {
      const [place] = await this.database.db
        .select()
        .from(places)
        .where(eq(places.id, placeId))
        .limit(1);
      if (place) slug = place.territorySlug;
    }
    const [perfil] = await this.database.db
      .select()
      .from(territoryProfiles)
      .where(eq(territoryProfiles.territorySlug, slug))
      .limit(1);
    return perfil?.tags ?? [];
  }

  private async rutasCandidatas(): Promise<RutaCandidata[]> {
    const { paths } = await import('../db/schema');
    const rows = await this.database.db.select().from(paths).where(eq(paths.active, true));
    return rows.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      dimensionCode: p.dimensionCode ?? '',
      description: p.description ?? undefined
    }));
  }
}
