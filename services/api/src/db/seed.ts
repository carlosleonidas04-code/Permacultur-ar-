import { DatabaseService } from './database.service';
import {
  ACCIONES_AGUA_QUE_VUELVE,
  DIMENSIONES,
  ETAPAS_AGUA_QUE_VUELVE,
  METRICAS,
  PERFIL_SAN_JUAN,
  PLANTILLA_DIAGNOSTICO_HOGAR,
  RUTA_AGUA_QUE_VUELVE,
  TERRITORIOS
} from './seed-data';
import {
  actions,
  dimensions,
  diagnosticTemplates,
  metricDefinitions,
  pathSteps,
  paths,
  territories,
  territoryProfiles
} from './schema';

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

  // IT0-3 — Slice vertical «Agua que vuelve»
  await db.insert(paths).values(RUTA_AGUA_QUE_VUELVE).onConflictDoNothing();
  await db.insert(pathSteps).values(ETAPAS_AGUA_QUE_VUELVE).onConflictDoNothing();
  await db.insert(actions).values(ACCIONES_AGUA_QUE_VUELVE).onConflictDoNothing();

  console.log(
    `Seeds cargados: ${DIMENSIONES.length} dimensiones, ${METRICAS.length} métricas, ${TERRITORIOS.length} territorios, perfil San Juan, plantilla diagnóstico hogar v1, ruta "${RUTA_AGUA_QUE_VUELVE.title}" con ${ETAPAS_AGUA_QUE_VUELVE.length} etapas y ${ACCIONES_AGUA_QUE_VUELVE.length} acciones.`
  );
  await database.pool.end();
}

seed().catch((error) => {
  console.error('Seed falló:', error);
  process.exit(1);
});
