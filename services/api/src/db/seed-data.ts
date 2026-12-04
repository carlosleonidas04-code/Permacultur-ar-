/**
 * Datos semilla — fuente única de los catálogos base.
 * Ref: docs/product/dimensions.md, docs/architecture/data-model.md,
 *      docs/product/diagnostic-engine.md, docs/territory/san-juan.md
 */

export const DIMENSIONES = [
  { code: 'agua', name: 'Agua', description: 'Cuidar, captar, usar y devolver el agua.', color: '#2A6F97', icon: 'gota', sortOrder: 1 },
  { code: 'suelo_alimentos', name: 'Suelo y alimentos', description: 'Regenerar el suelo y producir alimentos sanos.', color: '#7A5230', icon: 'brote', sortOrder: 2 },
  { code: 'biodiversidad_territorio', name: 'Biodiversidad y territorio', description: 'Restaurar y proteger la vida del lugar.', color: '#3E7C4F', icon: 'hoja', sortOrder: 3 },
  { code: 'energia_clima', name: 'Energía y clima', description: 'Reducir demanda y generar energía limpia.', color: '#E9A13B', icon: 'sol', sortOrder: 4 },
  { code: 'habitat_construccion', name: 'Hábitat y construcción', description: 'Habitar con menor impacto y mayor confort.', color: '#8C6A4F', icon: 'casa', sortOrder: 5 },
  { code: 'residuos_circularidad', name: 'Residuos y circularidad', description: 'Cerrar ciclos de materiales y nutrientes.', color: '#6C8E4E', icon: 'ciclo', sortOrder: 6 },
  { code: 'economia_produccion', name: 'Economía y producción', description: 'Sostener medios de vida justos y resilientes.', color: '#B07D2B', icon: 'manos', sortOrder: 7 },
  { code: 'comunidad_gobernanza', name: 'Comunidad y gobernanza', description: 'Decidir, cuidar y organizarnos colectivamente.', color: '#4C6FA5', icon: 'personas', sortOrder: 8 },
  { code: 'salud_cultura_bienestar', name: 'Salud, cultura y bienestar', description: 'Cuidar cuerpo, mente, vínculos y sentido.', color: '#9C5C8A', icon: 'flor', sortOrder: 9 }
];

export const METRICAS = [
  { code: 'water_saved', name: 'Agua ahorrada', unit: 'litros', dimensionCode: 'agua', calculationMethod: 'Registro del usuario con método declarado', confidenceLevel: 'self_reported' },
  { code: 'water_harvested', name: 'Agua captada', unit: 'litros', dimensionCode: 'agua', calculationMethod: 'Volumen de sistema o registro del usuario', confidenceLevel: 'self_reported' },
  { code: 'organic_waste_composted', name: 'Residuos orgánicos compostados', unit: 'kg', dimensionCode: 'residuos_circularidad', calculationMethod: 'Peso registrado o estimado por volumen', confidenceLevel: 'self_reported' },
  { code: 'food_produced', name: 'Alimentos producidos', unit: 'kg', dimensionCode: 'suelo_alimentos', calculationMethod: 'Peso cosechado registrado', confidenceLevel: 'self_reported' },
  { code: 'soil_improved_area', name: 'Superficie de suelo mejorado', unit: 'm2', dimensionCode: 'suelo_alimentos', calculationMethod: 'Superficie cubierta registrada', confidenceLevel: 'estimated' },
  { code: 'native_plants_planted', name: 'Plantas nativas implantadas', unit: 'unidades', dimensionCode: 'biodiversidad_territorio', calculationMethod: 'Conteo registrado', confidenceLevel: 'self_reported' },
  { code: 'energy_generated', name: 'Energía generada', unit: 'kWh', dimensionCode: 'energia_clima', calculationMethod: 'Medición del sistema o estimación', confidenceLevel: 'estimated' },
  { code: 'energy_saved', name: 'Energía ahorrada', unit: 'kWh', dimensionCode: 'energia_clima', calculationMethod: 'Comparación de consumos', confidenceLevel: 'estimated' },
  { code: 'waste_diverted', name: 'Residuos desviados', unit: 'kg', dimensionCode: 'residuos_circularidad', calculationMethod: 'Peso registrado', confidenceLevel: 'self_reported' },
  { code: 'community_participants', name: 'Participantes activos', unit: 'personas', dimensionCode: 'comunidad_gobernanza', calculationMethod: 'Conteo de participantes con consentimiento', confidenceLevel: 'self_reported' },
  { code: 'volunteer_hours', name: 'Horas de voluntariado', unit: 'horas', dimensionCode: 'comunidad_gobernanza', calculationMethod: 'Registro de asistencia', confidenceLevel: 'self_reported' }
];

export const TERRITORIOS = [
  { slug: 'argentina', level: 'country', name: 'Argentina', parentSlug: null },
  { slug: 'provincia-san-juan', level: 'province', name: 'San Juan', parentSlug: 'argentina' },
  { slug: 'departamento-capital', level: 'department', name: 'Departamento Capital', parentSlug: 'provincia-san-juan' },
  { slug: 'departamento-santa-lucia', level: 'department', name: 'Departamento Santa Lucía', parentSlug: 'provincia-san-juan' },
  { slug: 'localidad-gran-san-juan', level: 'locality', name: 'Gran San Juan', parentSlug: 'departamento-capital' }
];

export const PERFIL_SAN_JUAN = {
  territorySlug: 'provincia-san-juan',
  climate: 'Árido continental de montaña, oasis bajo riego',
  rainfallMmPerYear: 94,
  summary:
    'Zona árida con alta radiación solar y fuerte dependencia del riego. Prioridades: agua, suelo, confort térmico y biodiversidad de zonas áridas.',
  tags: ['arid', 'high_solar_radiation', 'irrigated_valley', 'urban_heat']
};

export const PLANTILLA_DIAGNOSTICO_HOGAR = {
  id: 'tpl_home_san_juan_v1',
  name: 'Diagnóstico regenerativo — hogar (San Juan)',
  audience: 'home',
  version: 1,
  questions: [
    { key: 'water_source', label: '¿De dónde viene el agua de tu lugar?', options: ['red_municipal', 'pozo', 'canal_riego', 'otra'] },
    { key: 'irrigation_method', label: '¿Cómo regás actualmente?', options: ['manguera_manual', 'aspersion', 'goteo', 'inundacion', 'no_riego'] },
    { key: 'outdoor_space', label: '¿Qué espacio exterior tenés?', options: ['patio', 'balcon', 'terraza', 'terreno', 'ninguno'] },
    { key: 'area', label: 'Superficie aproximada en m²', options: ['menos_20', '20_50', '50_200', 'mas_200'] },
    { key: 'sun_hours', label: '¿Cuántas horas de sol directo recibe?', options: ['menos_3', '3_6', 'mas_6'] },
    { key: 'soil_state', label: '¿Cómo está tu suelo?', options: ['desconocido', 'degradado', 'regular', 'fertile'] },
    { key: 'organic_separation', label: '¿Separás los residuos orgánicos?', options: ['si', 'no', 'a_veces'] },
    { key: 'compost', label: '¿Tenés compostera?', options: ['si', 'no'] },
    { key: 'garden', label: '¿Tenés huerta, plantas o árboles?', options: ['huerta', 'plantas', 'arboles', 'nada'] },
    { key: 'heating_cooling', label: '¿Cómo calentás o refrescás tu vivienda?', options: ['gas', 'electrico', 'acondicionado', 'pasivo', 'nada'] },
    { key: 'community_participation', label: '¿Participás en actividades vecinales o comunitarias?', options: ['frecuente', 'a_veces', 'nunca'] },
    { key: 'priorities', label: '¿Qué te preocupa más hoy?', options: ['agua', 'alimentos', 'energia', 'residuos', 'comunidad', 'biodiversidad'] }
  ]
};    { key: 'priorities', label: '¿Qué te preocupa más hoy?', options: ['agua', 'alimentos', 'energia', 'residuos', 'comunidad', 'biodiversidad'] }
  ]
};

// ============================================================
// IT0-3 — Slice vertical «Agua que vuelve» (hogar San Juan)
// Ref: docs/product/diagnostic-engine.md, épica #1
// ============================================================

export const RUTA_AGUA_QUE_VUELVE = {
  id: 'path_agua_que_vuelve_v1',
  slug: 'agua-que-vuelve',
  title: 'Agua que vuelve',
  description:
    'Cinco etapas para que el agua de tu hogar rinda el doble: medir, mejorar el riego, captar, reutilizar y compartir.',
  dimensionCode: 'agua',
  audience: 'home',
  version: 1,
  active: true
};

export const ETAPAS_AGUA_QUE_VUELVE = [
  {
    id: 'ps_agua_1_medir',
    pathId: 'path_agua_que_vuelve_v1',
    stepNumber: 1,
    title: 'Medí y detectá pérdidas',
    description: 'Conocé cuánta agua usás y encontrá fugas: no se puede cuidar lo que no se mide.',
    estimatedMinutes: 45
  },
  {
    id: 'ps_agua_2_riego',
    pathId: 'path_agua_que_vuelve_v1',
    stepNumber: 2,
    title: 'Mejorá la forma de regar',
    description: 'Del riego por manguera al riego de precisión: menos litros, mismos cultivos.',
    estimatedMinutes: 45
  },
  {
    id: 'ps_agua_3_captar',
    pathId: 'path_agua_que_vuelve_v1',
    stepNumber: 3,
    title: 'Captá agua',
    description: 'Aprovechá las pocas lluvias del oasis: techos, canaletas y tanques.',
    estimatedMinutes: 60
  },
  {
    id: 'ps_agua_4_reutilizar',
    pathId: 'path_agua_que_vuelve_v1',
    stepNumber: 4,
    title: 'Reutilizá el agua',
    description: 'Agua gris de lavabo y lavarropas hacia el jardín, con filtros simples.',
    estimatedMinutes: 50
  },
  {
    id: 'ps_agua_5_compartir',
    pathId: 'path_agua_que_vuelve_v1',
    stepNumber: 5,
    title: 'Compartí lo aprendido',
    description: 'Mostrá tus resultados al barrio: el agua aprende cuando circula entre vecinos.',
    estimatedMinutes: 30
  }
];

export const ACCIONES_AGUA_QUE_VUELVE = [
  {
    id: 'act_medir_consumo',
    title: 'Medí tu consumo de agua',
    description:
      'Leé el medidor o registrá tu consumo durante una semana: es la línea de base de todo lo demás.',
    dimensionCode: 'agua',
    stepId: 'ps_agua_1_medir',
    estimatedMinutes: 20,
    difficulty: 'facil',
    metricCode: 'water_saved',
    defaultAmount: 40,
    active: true
  },
  {
    id: 'act_detectar_fugas',
    title: 'Detectá fugas en tu casa',
    description:
      'Revisá canillas, cisternas y conexiones: una goteando despericia decenas de litros por día.',
    dimensionCode: 'agua',
    stepId: 'ps_agua_1_medir',
    estimatedMinutes: 25,
    difficulty: 'facil',
    metricCode: 'water_saved',
    defaultAmount: 30,
    active: true
  },
  {
    id: 'act_mulching',
    title: 'Aplicá mulching',
    description:
      'Cubrí el suelo con paja, hojas o restos de poda: reduce la evaporación en clima árido y alimenta el suelo.',
    dimensionCode: 'agua',
    stepId: 'ps_agua_2_riego',
    estimatedMinutes: 30,
    difficulty: 'facil',
    metricCode: 'water_saved',
    defaultAmount: 50,
    active: true
  },
  {
    id: 'act_goteo_piloto',
    title: 'Montá un piloto de riego por goteo',
    description:
      'Con botellas recicladas o goteros baratos: el riego de máxima eficiencia, empezando por una cantero.',
    dimensionCode: 'agua',
    stepId: 'ps_agua_2_riego',
    estimatedMinutes: 60,
    difficulty: 'medio',
    metricCode: 'water_saved',
    defaultAmount: 80,
    active: true
  }
];

export const METRICA_SEMILLAS_INTERCAMBIADAS = {
  code: 'seeds_exchanged',
  name: 'Semillas intercambiadas',
  unit: 'unidades',
  dimensionCode: 'suelo_alimentos',
  calculationMethod: 'Conteo registrado en trueques o banco de semillas',
  confidenceLevel: 'self_reported'
};

// ============================================================

// ============================================================
// IT0-3 — Slice vertical «Agua que vuelve» (hogar San Juan)
// Ref: docs/product/diagnostic-engine.md, épica #1
// ============================================================

// IT0-5 — Seeds de las rutas 2-5 de lanzamiento (contenidos v1)
// Ref: docs/product/sanjuan-content.md (rutas, acciones prioritarias)
// ============================================================

export const RUTA_SUELO_VIVO = {
  id: 'path_suelo_vivo_v1',
  slug: 'suelo-vivo',
  title: 'Suelo vivo',
  description:
    'Transformá residuos orgánicos en fertilidad: separar, compostar, mejorar el suelo, cultivar adaptado y compartir excedentes.',
  dimensionCode: 'suelo_alimentos',
  audience: 'home',
  version: 1,
  active: true
};

export const ETAPAS_SUELO_VIVO = [
  { id: 'ps_suelo_1_separar', pathId: 'path_suelo_vivo_v1', stepNumber: 1, title: 'Separá y observá', description: 'Identificá tus residuos orgánicos y el estado de tu suelo: todo ciclo de fertilidad empieza ahí.', estimatedMinutes: 30 },
  { id: 'ps_suelo_2_compostar', pathId: 'path_suelo_vivo_v1', stepNumber: 2, title: 'Iniciá compostaje', description: 'Creá un ciclo local de nutrientes: compostera simple, equilibrando secos y húmedos.', estimatedMinutes: 45 },
  { id: 'ps_suelo_3_mejorar', pathId: 'path_suelo_vivo_v1', stepNumber: 3, title: 'Mejorá el suelo', description: 'Aplicá mulching y compost maduro: cobertura, materia orgánica y vida.', estimatedMinutes: 40 },
  { id: 'ps_suelo_4_cultivar', pathId: 'path_suelo_vivo_v1', stepNumber: 4, title: 'Cultivá adaptado', description: 'Sembrá según el calendario estacional y la disponibilidad hídrica de tu zona.', estimatedMinutes: 50 },
  { id: 'ps_suelo_5_compartir', pathId: 'path_suelo_vivo_v1', stepNumber: 5, title: 'Compartí excedentes', description: 'Intercambiá semillas, compost y cosechas con vecinas y vecinos.', estimatedMinutes: 40 }
];

export const ACCIONES_SUELO_VIVO = [
  { id: 'act_separar_organicos', title: 'Separá tus residuos orgánicos', description: 'Un balde con tapa y un poco de técnica: separar es el primer paso del ciclo de fertilidad.', dimensionCode: 'residuos_circularidad', stepId: 'ps_suelo_1_separar', estimatedMinutes: 20, difficulty: 'facil', metricCode: 'organic_waste_composted', defaultAmount: 5, active: true },
  { id: 'act_iniciar_compostera', title: 'Iniciá una compostera', description: 'Con cajones de madera o un tacho: capas secas y húmedas, aire y paciencia. Sin carnes ni lácteos.', dimensionCode: 'residuos_circularidad', stepId: 'ps_suelo_2_compostar', estimatedMinutes: 45, difficulty: 'facil', metricCode: 'organic_waste_composted', defaultAmount: 20, active: true },
  { id: 'act_mulching_huerta', title: 'Cubrí tu huerta con mulching', description: 'Paja, hojas secas o restos de poda sobre el suelo: menos evaporación, más fertilidad.', dimensionCode: 'suelo_alimentos', stepId: 'ps_suelo_3_mejorar', estimatedMinutes: 30, difficulty: 'facil', metricCode: 'soil_improved_area', defaultAmount: 12, active: true },
  { id: 'act_banco_semillas', title: 'Creá un banco de semillas', description: 'Guardá, etiquetá e intercambiá semillas de variedades adaptadas a tu zona.', dimensionCode: 'suelo_alimentos', stepId: 'ps_suelo_5_compartir', estimatedMinutes: 40, difficulty: 'facil', metricCode: 'seeds_exchanged', defaultAmount: 10, active: true }
];

export const RUTA_BARRIO_CIRCULAR = {
  id: 'path_barrio_circular_v1',
  slug: 'barrio-circular',
  title: 'Barrio circular',
  description:
    'Activá redes vecinales para reducir residuos, compartir recursos y fortalecer la economía local del barrio.',
  dimensionCode: 'residuos_circularidad',
  audience: 'neighborhood',
  version: 1,
  active: true
};

export const ETAPAS_BARRIO_CIRCULAR = [
  { id: 'ps_barrio_1_mapear', pathId: 'path_barrio_circular_v1', stepNumber: 1, title: 'Mapeá el barrio', description: 'Identificá espacios, recursos, habilidades y necesidades de quienes te rodean.', estimatedMinutes: 60 },
  { id: 'ps_barrio_2_punto', pathId: 'path_barrio_circular_v1', stepNumber: 2, title: 'Creá un punto circular', description: 'Compostera barrial, punto de intercambio o acopio: con responsables y protocolos claros.', estimatedMinutes: 90 },
  { id: 'ps_barrio_3_red', pathId: 'path_barrio_circular_v1', stepNumber: 3, title: 'Activá la red', description: 'Grupo barrial, ofertas y necesidades, trueques: la circularidad es social antes que técnica.', estimatedMinutes: 45 },
  { id: 'ps_barrio_4_jornadas', pathId: 'path_barrio_circular_v1', stepNumber: 4, title: 'Organizá jornadas', description: 'Reparación, voluntariado, educación ambiental: encuentros que sostienen la red.', estimatedMinutes: 120 },
  { id: 'ps_barrio_5_celebrar', pathId: 'path_barrio_circular_v1', stepNumber: 5, title: 'Medí y celebrá', description: 'Registren resultados colectivos y apruébenlos en asamblea: celebrar consolida el hábito.', estimatedMinutes: 60 }
];

export const ACCIONES_BARRIO_CIRCULAR = [
  { id: 'act_mapear_barrio', title: 'Mapeá recursos y necesidades del barrio', description: 'Una recorrida o una encuesta simple: quién tiene qué y quién necesita qué.', dimensionCode: 'comunidad_gobernanza', stepId: 'ps_barrio_1_mapear', estimatedMinutes: 60, difficulty: 'facil', metricCode: 'community_participants', defaultAmount: 10, active: true },
  { id: 'act_punto_compost_barrial', title: 'Creá un punto de compostaje barrial', description: 'Con responsables, horarios y protocolos. Nunca residuos peligrosos, electrónicos ni sanitarios.', dimensionCode: 'residuos_circularidad', stepId: 'ps_barrio_2_punto', estimatedMinutes: 120, difficulty: 'medio', metricCode: 'waste_diverted', defaultAmount: 40, active: true },
  { id: 'act_grupo_permacultura', title: 'Formá un grupo de permacultura urbana', description: 'Un grupo de mensajería y un encuentro al mes: suficiente para arrancar.', dimensionCode: 'comunidad_gobernanza', stepId: 'ps_barrio_3_red', estimatedMinutes: 45, difficulty: 'facil', metricCode: 'community_participants', defaultAmount: 8, active: true },
  { id: 'act_trueque_semillas', title: 'Organizá un trueque de semillas', description: 'Fecha, mesa, carteles y normas simples: el trueque más fácil y festivo de organizar.', dimensionCode: 'comunidad_gobernanza', stepId: 'ps_barrio_4_jornadas', estimatedMinutes: 90, difficulty: 'medio', metricCode: 'seeds_exchanged', defaultAmount: 20, active: true }
];

export const RUTA_CASA_FRESCA_SOLAR = {
  id: 'path_casa_fresca_solar_v1',
  slug: 'casa-fresca-y-solar',
  title: 'Casa fresca y solar',
  description:
    'Mejorá el confort térmico y reducí la demanda energética antes de invertir: sombra, ventilación y después sol.',
  dimensionCode: 'energia_clima',
  audience: 'home',
  version: 1,
  active: true
};

export const ETAPAS_CASA_FRESCA_SOLAR = [
  { id: 'ps_casa_1_mapear', pathId: 'path_casa_fresca_solar_v1', stepNumber: 1, title: 'Mapeá sol y confort', description: 'Identificá exposición solar, sombra, ventilación y qué horas tu casa más sufre.', estimatedMinutes: 45 },
  { id: 'ps_casa_2_reducir', pathId: 'path_casa_fresca_solar_v1', stepNumber: 2, title: 'Reducí la demanda', description: 'Sombra, ventilación cruzada, sellado y eficiencia: lo más barato es no gastar.', estimatedMinutes: 60 },
  { id: 'ps_casa_3_evaluar', pathId: 'path_casa_fresca_solar_v1', stepNumber: 3, title: 'Evaluá el potencial solar', description: 'Dimensioná fotovoltaico o térmico con datos reales de tu consumo y tu techo.', estimatedMinutes: 60 },
  { id: 'ps_casa_4_implementar', pathId: 'path_casa_fresca_solar_v1', stepNumber: 4, title: 'Implementá y monitoreá', description: 'Instalá con personal habilitado lo que decidiste y seguí tu consumo.', estimatedMinutes: 90 }
];

export const ACCIONES_CASA_FRESCA_SOLAR = [
  { id: 'act_mapear_sombra', title: 'Mapeá sol, sombra y ventilación', description: 'Un plano simple de tu casa: dónde pega el sol de enero y por dónde entra el aire.', dimensionCode: 'habitat_construccion', stepId: 'ps_casa_1_mapear', estimatedMinutes: 30, difficulty: 'facil', metricCode: 'energy_saved', defaultAmount: 20, active: true },
  { id: 'act_ventilacion_cruzada', title: 'Generá ventilación cruzada', description: 'Abrí circuitos de aire entre ventanas opuestas: confort gratis en clima seco.', dimensionCode: 'habitat_construccion', stepId: 'ps_casa_2_reducir', estimatedMinutes: 25, difficulty: 'facil', metricCode: 'energy_saved', defaultAmount: 30, active: true },
  { id: 'act_sellado_aberturas', title: 'Sellá aberturas y filtraciones', description: 'Burletes y sellador: el aire acondicionado rinde mucho más con la casa cerrada.', dimensionCode: 'habitat_construccion', stepId: 'ps_casa_2_reducir', estimatedMinutes: 45, difficulty: 'medio', metricCode: 'energy_saved', defaultAmount: 25, active: true },
  { id: 'act_potencial_solar', title: 'Calculá tu potencial solar preliminar', description: 'Superficie de techo útil, orientación, sombras y consumo: el número antes de la inversión.', dimensionCode: 'energia_clima', stepId: 'ps_casa_3_evaluar', estimatedMinutes: 40, difficulty: 'medio', metricCode: 'energy_generated', defaultAmount: 50, active: true }
];

export const RUTA_TERRITORIO_RESILIENTE = {
  id: 'path_territorio_resiliente_v1',
  slug: 'territorio-resiliente',
  title: 'Territorio resiliente',
  description:
    'Fortalecé agua, suelo, biodiversidad y producción en fincas, comunidades rurales y zonas de montaña.',
  dimensionCode: 'biodiversidad_territorio',
  audience: 'farm',
  version: 1,
  active: true
};

export const ETAPAS_TERRITORIO_RESILIENTE = [
  { id: 'ps_terr_1_mapear', pathId: 'path_territorio_resiliente_v1', stepNumber: 1, title: 'Mapeá el territorio', description: 'Agua, suelo, cobertura vegetal, riesgos y recursos: el diseño parte del mapa.', estimatedMinutes: 60 },
  { id: 'ps_terr_2_agua', pathId: 'path_territorio_resiliente_v1', stepNumber: 2, title: 'Protegé el agua', description: 'Riego localizado, infiltración y captación: cada gota manejada en su lugar.', estimatedMinutes: 90 },
  { id: 'ps_terr_3_suelo', pathId: 'path_territorio_resiliente_v1', stepNumber: 3, title: 'Regenerá el suelo', description: 'Cobertura, materia orgánica y fertilidad en los sectores más degradados.', estimatedMinutes: 120 },
  { id: 'ps_terr_4_diversificar', pathId: 'path_territorio_resiliente_v1', stepNumber: 4, title: 'Diversificá', description: 'Especies funcionales y nativas, bordes, sombra y producciones complementarias.', estimatedMinutes: 60 },
  { id: 'ps_terr_5_monitorear', pathId: 'path_territorio_resiliente_v1', stepNumber: 5, title: 'Monitoreá y ajustá', description: 'Registrá resultados, compará años y ajustá el diseño: la resiliencia se mide.', estimatedMinutes: 45 }
];

export const ACCIONES_TERRITORIO_RESILIENTE = [
  { id: 'act_mapear_predio', title: 'Mapeá predio, riego y sectores degradados', description: 'Croquis con sectores: dónde llueve, dónde escurre, dónde falla el riego.', dimensionCode: 'biodiversidad_territorio', stepId: 'ps_terr_1_mapear', estimatedMinutes: 60, difficulty: 'medio', metricCode: 'soil_improved_area', defaultAmount: 100, active: true },
  { id: 'act_riego_localizado_parcela', title: 'Diseñá una parcela piloto con riego localizado', description: 'Un sector pequeño con goteo y mulching: medir antes de escalar.', dimensionCode: 'agua', stepId: 'ps_terr_2_agua', estimatedMinutes: 90, difficulty: 'medio', metricCode: 'water_saved', defaultAmount: 150, active: true },
  { id: 'act_compost_maduro_parcela', title: 'Aplicá compost maduro y cobertura', description: 'Alimentá el suelo del sector piloto con lo que ya producís de residuos.', dimensionCode: 'suelo_alimentos', stepId: 'ps_terr_3_suelo', estimatedMinutes: 120, difficulty: 'medio', metricCode: 'soil_improved_area', defaultAmount: 200, active: true },
  { id: 'act_nativas_bordes', title: 'Plantá nativas y funcionales en bordes', description: 'Algarrobo, acacia visco, jarilla o atamisqui: sombra, fijación de nitrógeno y biodiversidad. Evitá invasoras y alto consumo hídrico.', dimensionCode: 'biodiversidad_territorio', stepId: 'ps_terr_4_diversificar', estimatedMinutes: 60, difficulty: 'medio', metricCode: 'native_plants_planted', defaultAmount: 15, active: true }
];
