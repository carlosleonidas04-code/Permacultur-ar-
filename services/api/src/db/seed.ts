import { DatabaseService } from './database.service';
import {
  DIMENSIONES,
  METRICAS,
  PERFIL_SAN_JUAN,
  PLANTILLA_DIAGNOSTICO_HOGAR,
  TERRITORIOS
} from './seed-data';
import { dimensions, diagnosticTemplates, metricDefinitions, territories, territoryProfiles } from './schema';

/**
 * Seeds base: `npm run seed` (requiere PostGIS corriendo vía docker-compose).
 * Idempotente: onConflictDoNothing en cada inserción.
 */
async function seed() {
  const database = new DatabaseService();
  const db = database.db;

  await db.insert(dimensions).values(DIMENSIONES).onConflictDoNothing();
  await db.insert(metricDefinitions).values(METRICAS).onConflictDoNothing();
  await db.insert(territories).values(TERRITORIOS).onConflictDoNothing();
  await db.insert(territoryProfiles).values(PERFIL_SAN_JUAN).onConflictDoNothing();
  await db.insert(diagnosticTemplates).values(PLANTILLA_DIAGNOSTICO_HOGAR).onConflictDoNothing();

  console.log(
    `Seeds cargados: ${DIMENSIONES.length} dimensiones, ${METRICAS.length} métricas, ${TERRITORIOS.length} territorios, perfil San Juan, plantilla diagnóstico hogar v1.`
  );
  await database.pool.end();
}

seed().catch((error) => {
  console.error('Seed falló:', error);
  process.exit(1);
});
