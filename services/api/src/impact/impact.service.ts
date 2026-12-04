import { ForbiddenException, Injectable } from '@nestjs/common';
import { eq, sql } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import { impactRecords, metricDefinitions } from '../db/schema';

@Injectable()
export class ImpactService {
  constructor(private readonly database: DatabaseService) {}

  /**
   * Resumen de impacto de un usuario, agregado por métrica.
   * Sólo el propio usuario puede consultar su resumen (v1, sin perfiles públicos).
   */
  async summary(requesterId: string, userId: string) {
    if (requesterId !== userId) {
      throw new ForbiddenException('Sólo podés consultar tu propio resumen de impacto.');
    }

    const registros = await this.database.db
      .select({
        metricCode: impactRecords.metricCode,
        total: sql<number>`sum(${impactRecords.amount})`.as('total'),
        registros: sql<number>`count(*)`.as('registros'),
        confidenceLevel: impactRecords.confidenceLevel
      })
      .from(impactRecords)
      .where(eq(impactRecords.userId, userId))
      .groupBy(impactRecords.metricCode, impactRecords.confidenceLevel);

    const metricas = await this.database.db.select().from(metricDefinitions);
    const porMetrica = registros.map((r) => {
      const metrica = metricas.find((m) => m.code === r.metricCode);
      return {
        metricCode: r.metricCode,
        metricName: metrica?.name ?? r.metricCode,
        unit: metrica?.unit ?? '',
        dimensionCode: metrica?.dimensionCode ?? null,
        confidenceLevel: r.confidenceLevel,
        total: Number(r.total ?? 0),
        registros: Number(r.registros ?? 0)
      };
    });

    return {
      userId,
      metrics: porMetrica,
      totalRegistros: porMetrica.reduce((acc, m) => acc + m.registros, 0)
    };
  }
}
