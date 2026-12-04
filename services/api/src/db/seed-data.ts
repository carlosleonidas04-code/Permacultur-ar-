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
};
