import { DatabaseService } from './database.service';
import {
  ACCIONES_AGUA_QUE_VUELVE,
  ACCIONES_BARRIO_CIRCULAR,
  ACCIONES_CASA_FRESCA_SOLAR,
  ACCIONES_SUELO_VIVO,
  ACCIONES_TERRITORIO_RESILIENTE,
  DIMENSIONES,
  ETAPAS_AGUA_QUE_VUELVE,
  ETAPAS_BARRIO_CIRCULAR,
  ETAPAS_CASA_FRESCA_SOLAR,
  ETAPAS_SUELO_VIVO,
  ETAPAS_TERRITORIO_RESILIENTE,
  METRICAS,
  METRICA_SEMILLAS_INTERCAMBIADAS,
  PERFIL_SAN_JUAN,
  PLANTILLA_DIAGNOSTICO_HOGAR,
  RUTA_AGUA_QUE_VUELVE,
  RUTA_BARRIO_CIRCULAR,
  RUTA_CASA_FRESCA_SOLAR,
  RUTA_SUELO_VIVO,
  RUTA_TERRITORIO_RESILIENTE,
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
  await db.insert(metricDefinitions).values([...METRICAS, METRICA_SEMILLAS_INTERCAMBIADAS]).onConflictDoNothing();
  await db.insert(territories).values(TERRITORIOS).onConflictDoNothing();
  await db.insert(territoryProfiles).values(PERFIL_SAN_JUAN).onConflictDoNothing();
  await db.insert(diagnosticTemplates).values(PLANTILLA_DIAGNOSTICO_HOGAR).onConflictDoNothing();

  // Rutas de lanzamiento v1 (5 rutas, 24 etapas, 20 acciones)
  const rutas = [
    RUTA_AGUA_QUE_VUELVE,
    RUTA_SUELO_VIVO,
    RUTA_BARRIO_CIRCULAR,
    RUTA_CASA_FRESCA_SOLAR,
    RUTA_TERRITORIO_RESILIENTE
  ];
  const etapas = [
    ...ETAPAS_AGUA_QUE_VUELVE,
    ...ETAPAS_SUELO_VIVO,
    ...ETAPAS_BARRIO_CIRCULAR,
    ...ETAPAS_CASA_FRESCA_SOLAR,
    ...ETAPAS_TERRITORIO_RESILIENTE
  ];
  const acciones = [
    ...ACCIONES_AGUA_QUE_VUELVE,
    ...ACCIONES_SUELO_VIVO,
    ...ACCIONES_BARRIO_CIRCULAR,
    ...ACCIONES_CASA_FRESCA_SOLAR,
    ...ACCIONES_TERRITORIO_RESILIENTE
  ];

  await db.insert(paths).values(rutas).onConflictDoNothing();
  await db.insert(pathSteps).values(etapas).onConflictDoNothing();
  await db.insert(actions).values(acciones).onConflictDoNothing();

  console.log(
    `Seeds cargados: ${DIMENSIONES.length} dimensiones, ${METRICAS.length + 1} métricas, ${TERRITORIOS.length} territorios, perfil San Juan, plantilla diagnóstico hogar v1, ${rutas.length} rutas con ${etapas.length} etapas y ${acciones.length} acciones.`
  );
  await database.pool.end();
}

seed().catch((error) => {
  console.error('Seed falló:', error);
  process.exit(1);
});
