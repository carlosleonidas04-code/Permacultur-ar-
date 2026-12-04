import {
  ForbiddenException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import {
  actions,
  impactRecords,
  metricDefinitions,
  pathSteps,
  paths,
  userActions
} from '../db/schema';
import { CreateUserActionDto, CompleteUserActionDto } from './dto/practices.dto';

@Injectable()
export class PracticesService {
  constructor(private readonly database: DatabaseService) {}

  /** Rutas activas con sus etapas y acciones (catálogo público). */
  async listPaths() {
    const rutas = await this.database.db
      .select()
      .from(paths)
      .where(eq(paths.active, true));

    const etapas = await this.database.db.select().from(pathSteps);
    const acciones = await this.database.db.select().from(actions).where(eq(actions.active, true));

    return rutas.map((ruta) => ({
      ...ruta,
      steps: etapas
        .filter((e) => e.pathId === ruta.id)
        .sort((a, b) => a.stepNumber - b.stepNumber)
        .map((etapa) => ({
          ...etapa,
          actions: acciones.filter((a) => a.stepId === etapa.id)
        }))
    }));
  }

  /** Catálogo público de acciones. */
  async listActions() {
    return this.database.db.select().from(actions).where(eq(actions.active, true));
  }

  async createUserAction(userId: string, dto: CreateUserActionDto) {
    const [accion] = await this.database.db
      .select()
      .from(actions)
      .where(eq(actions.id, dto.actionId))
      .limit(1);
    if (!accion || !accion.active) {
      throw new NotFoundException('Acción inexistente.');
    }

    if (dto.pathId) {
      const [ruta] = await this.database.db
        .select()
        .from(paths)
        .where(eq(paths.id, dto.pathId))
        .limit(1);
      if (!ruta) throw new NotFoundException('Ruta inexistente.');
    }

    const [row] = await this.database.db
      .insert(userActions)
      .values({
        userId,
        actionId: accion.id,
        pathId: dto.pathId ?? null
      })
      .returning();
    return row;
  }

  /**
   * Completa la acción del usuario y registra el impacto asociado.
   * Métrica self_reported (v1): se usa el monto por defecto de la acción;
   * la verificación humana queda para iteraciones posteriores.
   */
  async completeUserAction(
    userId: string,
    userActionId: string,
    dto: CompleteUserActionDto
  ) {
    const [registro] = await this.database.db
      .select()
      .from(userActions)
      .where(eq(userActions.id, userActionId))
      .limit(1);
    if (!registro) {
      throw new NotFoundException('Acción de usuario inexistente.');
    }
    if (registro.userId !== userId) {
      throw new ForbiddenException('La acción pertenece a otra cuenta.');
    }
    if (registro.status === 'completed') {
      throw new ForbiddenException('La acción ya fue completada.');
    }

    const [accion] = await this.database.db
      .select()
      .from(actions)
      .where(eq(actions.id, registro.actionId))
      .limit(1);

    const completedAt = new Date();
    const [row] = await this.database.db
      .update(userActions)
      .set({ status: 'completed', evidence: dto.evidence ?? null, completedAt })
      .where(eq(userActions.id, userActionId))
      .returning();

    let impactRecord = null;
    if (accion?.metricCode && accion.defaultAmount != null) {
      const [metrica] = await this.database.db
        .select()
        .from(metricDefinitions)
        .where(eq(metricDefinitions.code, accion.metricCode))
        .limit(1);
      if (metrica) {
        const [impacto] = await this.database.db
          .insert(impactRecords)
          .values({
            userId,
            userActionId: row.id,
            metricCode: accion.metricCode,
            amount: accion.defaultAmount,
            confidenceLevel: metrica.confidenceLevel ?? 'self_reported'
          })
          .returning();
        impactRecord = impacto;
      }
    }

    return { ...row, impactRecord };
  }
}
