/**
 * IT0-8 — Biblioteca v1: ruta «Diseñá tu lugar» + acciones de observación
 * y diseño + perfil territorial v1.2 con etiqueta de vientos fuertes.
 *
 * Fuentes (síntesis con atribución, sin reproducción de texto):
 * - Manual de Metodologías y Herramientas en Permacultura 1, Mayi Lekuona /
 *   Maïa Permaculture (licencia: obras derivadas permitidas con crédito y
 *   sin fines comerciales). Estructuras y herramientas de diseño por fase.
 * - Guía de Permacultura para el Usuario de la Tierra, Rosemary Morrow,
 *   ed. CIDEP Bariloche 2010. Captación de agua, cortavientos, espiral de
 *   hierbas, diseño contra desastres.
 * Ref: docs/biblioteca/metodos-diseno.md, docs/biblioteca/fichas-tecnicas.md
 */

export const PERFIL_SAN_JUAN_V12 = {
  territorySlug: 'provincia-san-juan',
  climate: 'Árido continental de montaña, oasis bajo riego',
  rainfallMmPerYear: 94,
  summary:
    'Zona árida, de alta radiación solar y vientos fuertes (Zonda), con fuerte dependencia del riego. Prioridades: agua, suelo, confort térmico y biodiversidad de zonas áridas.',
  tags: ['arid', 'high_solar_radiation', 'irrigated_valley', 'urban_heat', 'strong_winds']
};

export const RUTA_DISENA_TU_LUGAR = {
  id: 'path_disena_tu_lugar_v1',
  slug: 'disena-tu-lugar',
  title: 'Diseñá tu lugar',
  description:
    'El método de diseño en 5 pasos: observar, analizar, diseñar, implementar y evaluar. De la biblioteca de diseño en permacultura, adaptado a hogares y escuelas de San Juan.',
  dimensionCode: 'biodiversidad_territorio',
  audience: 'home',
  version: 1,
  active: true
};

export const ETAPAS_DISENA_TU_LUGAR = [
  {
    id: 'ps_disena_1_observar',
    pathId: 'path_disena_tu_lugar_v1',
    stepNumber: 1,
    title: 'Observá',
    description:
      'Sombras, vientos, especies y estaciones: el diseño empieza mirando. Sin observación, todo diseño es apuesta.',
    estimatedMinutes: 30
  },
  {
    id: 'ps_disena_2_analizar',
    pathId: 'path_disena_tu_lugar_v1',
    stepNumber: 2,
    title: 'Analizá',
    description:
      'Sectores (sol, viento, agua), entradas y salidas, y los números: cuánta lluvia cae sobre tu techo y adónde va.',
    estimatedMinutes: 40
  },
  {
    id: 'ps_disena_3_diseñar',
    pathId: 'path_disena_tu_lugar_v1',
    stepNumber: 3,
    title: 'Diseñá',
    description:
      'Colocá cada elemento donde se ayuda con los demás (ubicación relativa) y que cada cosa cumpla más de una función.',
    estimatedMinutes: 50
  },
  {
    id: 'ps_disena_4_implementar',
    pathId: 'path_disena_tu_lugar_v1',
    stepNumber: 4,
    title: 'Implementá',
    description:
      'Empezá chico y de mayor a menor permanencia: primero lo que cuesta cambiar después.',
    estimatedMinutes: 60
  },
  {
    id: 'ps_disena_5_evaluar',
    pathId: 'path_disena_tu_lugar_v1',
    stepNumber: 5,
    title: 'Evaluá',
    description:
      '¿Qué anduvo, qué faltó, qué sigue? La evaluación por ciclos convierte el diseño en aprendizaje.',
    estimatedMinutes: 30
  }
];

export const ACCIONES_BIBLIOTECA = [
  {
    id: 'act_mapa_sombras',
    title: 'Mapeá tus sombras',
    description:
      'Un día, tres pasadas: marcá en un croquis dónde hay pleno sol (más de 6 h), sombra parcial (3-6 h) y sombra (menos de 3 h). Es el mapa base de todo diseño.',
    dimensionCode: 'habitat_construccion',
    stepId: 'ps_disena_1_observar',
    estimatedMinutes: 20,
    difficulty: 'facil',
    metricCode: 'energy_saved',
    defaultAmount: 10,
    active: true
  },
  {
    id: 'act_relevar_especies',
    title: 'Relevá plantas y animales de tu lugar (DAFOR)',
    description:
      'Listá qué crece y quién visita tu lugar, clasificando por abundancia: dominantes, abundantes, frecuentes, ocasionales y raras. Repetilo por estación y verás la tendencia.',
    dimensionCode: 'biodiversidad_territorio',
    stepId: 'ps_disena_1_observar',
    estimatedMinutes: 20,
    difficulty: 'facil',
    metricCode: 'native_plants_planted',
    defaultAmount: 1,
    active: true
  },
  {
    id: 'act_croquis_sectores',
    title: 'Dibujá tus sectores',
    description:
      'Sobre un plano simple, marcá las energías que entran de afuera: sol de verano e invierno, viento Zonda, ruido, vistas y escurrimiento de agua. Los sectores no se cambian: se diseñan alrededor.',
    dimensionCode: 'biodiversidad_territorio',
    stepId: 'ps_disena_2_analizar',
    estimatedMinutes: 30,
    difficulty: 'facil',
    metricCode: 'native_plants_planted',
    defaultAmount: 1,
    active: true
  },
  {
    id: 'act_calculo_captacion',
    title: 'Calculá cuánta lluvia podés captar',
    description:
      'Superficie de techo (m²) × lluvia anual (mm) = litros potenciales. En San Juan, con unos 94 mm al año, cada 10 m² de techo son ~940 litros por año: el dato para dimensionar tanques y canaletas.',
    dimensionCode: 'agua',
    stepId: 'ps_disena_2_analizar',
    estimatedMinutes: 20,
    difficulty: 'facil',
    metricCode: 'water_harvested',
    defaultAmount: 500,
    active: true
  },
  {
    id: 'act_espiral_hierbas',
    title: 'Plantá una espiral de hierbas',
    description:
      'Una espiral de piedras o ladrillos crea microclimas: seco y soleado arriba, húmedo y en sombra abajo. Romero, salvia y tomillo arriba; menta y perejil abajo. Máximo uso en un metro cuadrado.',
    dimensionCode: 'suelo_alimentos',
    stepId: 'ps_disena_3_diseñar',
    estimatedMinutes: 45,
    difficulty: 'medio',
    metricCode: 'food_produced',
    defaultAmount: 2,
    active: true
  },
  {
    id: 'act_cortavientos_vegetal',
    title: 'Plantá un cortavientos',
    description:
      'Una hilera de especies nativas o frutales de 2-3 estratos frena el viento Zonda sin cerrarlo: filtra, no bloquea. Protege cultivos, suelo y confort de la casa.',
    dimensionCode: 'biodiversidad_territorio',
    stepId: 'ps_disena_4_implementar',
    estimatedMinutes: 60,
    difficulty: 'medio',
    metricCode: 'native_plants_planted',
    defaultAmount: 5,
    active: true
  },
  {
    id: 'act_plan_catstrofes',
    title: 'Armá tu plan familiar ante sequía y sismo',
    description:
      'Agua para 72 horas, alimentos que no necesitan cocción, linterna y radio, punto de encuentro y contacto de emergencia. Cada función importante respaldada por más de un recurso.',
    dimensionCode: 'comunidad_gobernanza',
    stepId: 'ps_disena_5_evaluar',
    estimatedMinutes: 40,
    difficulty: 'facil',
    metricCode: 'community_participants',
    defaultAmount: 2,
    active: true
  }
];
