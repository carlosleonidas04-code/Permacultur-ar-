/**
 * Reglas v1.2 del motor de diagnóstico.
 * Ref: docs/product/diagnostic-engine.md, docs/territory/san-juan.md
 *
 * Cada regla ajusta el puntaje de una dimensión según las respuestas del
 * diagnóstico y las etiquetas territoriales del lugar. Todas exponen una
 * `razon` legible: la recomendación debe ser explicable (regla 3 del
 * diagnostic-engine.md).
 *
 * Nota de diseño v1.1 (issue #16): la fórmula del doc con peso por dimensión
 * (base × peso + ajuste) queda diferida a la expansión multi-territorio; con
 * peso 1 equivale al modelo base + deltas. Los pesos por territorio se
 * configurarán en territory_profiles.
 *
 * Novedades v1.2 (issue #20): ajuste territorial `strong_winds` (viento
 * Zonda) a partir de la biblioteca de diseño — un lugar expuesto a vientos
 * fuertes y sin cobertura vegetal pierde biodiversidad y confort; el
 * cortavientos vegetal es la respuesta de diseño.
 */

export interface Regla {
  id: string;
  dimension: string;
  delta: number;
  /** Clave de la pregunta del diagnóstico cuya respuesta dispara la regla. */
  respuestaKey?: string;
  /** Etiqueta territorial que dispara la regla (sólo ajustes de territorio). */
  territorioTag?: string;
  condicion: (respuesta: string | undefined) => boolean;
  razon: string;
}

const SI = 'si';
const NO = 'no';

export const REGLAS_V12: Regla[] = [
  {
    id: 'agua_municipal',
    dimension: 'agua',
    delta: 40,
    respuestaKey: 'water_source',
    condicion: (r) => r === 'red_municipal',
    razon: 'Acceso a red municipal: base hídrica garantizada, queda el margen de eficiencia.'
  },
  {
    id: 'riego_manguera',
    dimension: 'agua',
    delta: -10,
    respuestaKey: 'irrigation_method',
    condicion: (r) => r === 'manguera_manual',
    razon: 'Riego con manguera manual: alto consumo y pérdida por evaporación.'
  },
  {
    id: 'riego_aspersion',
    dimension: 'agua',
    delta: -5,
    respuestaKey: 'irrigation_method',
    condicion: (r) => r === 'aspersion',
    razon: 'Riego por aspersión: evapora parte del agua en clima árido.'
  },
  {
    id: 'riego_goteo',
    dimension: 'agua',
    delta: 20,
    respuestaKey: 'irrigation_method',
    condicion: (r) => r === 'goteo',
    razon: 'Riego por goteo: máxima eficiencia hídrica, bien ahí.'
  },
  {
    id: 'organicos_no_separados',
    dimension: 'residuos_circularidad',
    delta: -15,
    respuestaKey: 'organic_separation',
    condicion: (r) => r === NO,
    razon: 'No separás orgánicos: nutrientes que podrían volver al suelo se van al vertedero.'
  },
  {
    id: 'organicos_separados',
    dimension: 'residuos_circularidad',
    delta: 15,
    respuestaKey: 'organic_separation',
    condicion: (r) => r === SI,
    razon: 'Separás orgánicos: base del ciclo de nutrientes.'
  },
  {
    id: 'compostera',
    dimension: 'suelo_alimentos',
    delta: 20,
    respuestaKey: 'compost',
    condicion: (r) => r === SI,
    razon: 'Compostera activa: ya existe un ciclo de fertilidad para el suelo.'
  },
  {
    id: 'suelo_degradado',
    dimension: 'suelo_alimentos',
    delta: -10,
    respuestaKey: 'soil_state',
    condicion: (r) => r === 'degradado',
    razon: 'Suelo degradado: conviene cubrir y alimentar antes de sembrar.'
  },
  {
    id: 'suelo_fertile',
    dimension: 'suelo_alimentos',
    delta: 10,
    respuestaKey: 'soil_state',
    condicion: (r) => r === 'fertile',
    razon: 'Suelo fértil: capital biológico a mantener.'
  },
  {
    id: 'huerta',
    dimension: 'suelo_alimentos',
    delta: 10,
    respuestaKey: 'garden',
    condicion: (r) => r === 'huerta',
    razon: 'Huerta activa: producción de alimentos en el lugar.'
  },
  {
    id: 'sol_intenso_potencial',
    dimension: 'energia_clima',
    delta: 15,
    respuestaKey: 'sun_hours',
    condicion: (r) => r === 'mas_6',
    razon: 'Más de 6 horas de sol directo: gran potencial solar y de diseño pasivo.'
  },
  {
    id: 'clima_pasivo',
    dimension: 'habitat_construccion',
    delta: 15,
    respuestaKey: 'heating_cooling',
    condicion: (r) => r === 'pasivo',
    razon: 'Confort pasivo: baja demanda energética, bien ahí.'
  },
  {
    id: 'clima_acondicionado',
    dimension: 'energia_clima',
    delta: -10,
    respuestaKey: 'heating_cooling',
    condicion: (r) => r === 'acondicionado',
    razon: 'Aire acondicionado como apoyo principal: alta demanda energética.'
  },
  {
    id: 'participacion_frecuente',
    dimension: 'comunidad_gobernanza',
    delta: 20,
    respuestaKey: 'community_participation',
    condicion: (r) => r === 'frecuente',
    razon: 'Participación frecuente: tejido social que sostiene la regeneración.'
  },
  {
    id: 'participacion_a_veces',
    dimension: 'comunidad_gobernanza',
    delta: 10,
    respuestaKey: 'community_participation',
    condicion: (r) => r === 'a_veces',
    razon: 'Participación ocasional: hay base para profundizar.'
  }
];

/**
 * Ajustes territoriales. Se aplican según las etiquetas del perfil del
 * territorio (territory_profiles.tags), empezando por San Juan.
 */
export const AJUSTES_TERRITORIALES_V12: Regla[] = [
  {
    id: 'terr_arid',
    dimension: 'agua',
    delta: -15,
    territorioTag: 'arid',
    condicion: () => true,
    razon: 'Territorio árido: cada litro cuenta más; prioridad hídrica estructural.'
  },
  {
    id: 'terr_radiacion_alta',
    dimension: 'energia_clima',
    delta: 10,
    territorioTag: 'high_solar_radiation',
    condicion: () => true,
    razon: 'Alta radiación solar: recurso energético abundante para aprovechar.'
  },
  {
    id: 'terr_valle_riego',
    dimension: 'agua',
    delta: -10,
    territorioTag: 'irrigated_valley',
    condicion: () => true,
    razon: 'Valle bajo riego: presión sobre la cuenca; eficiencia hídrica clave.'
  },
  {
    id: 'terr_isla_calor',
    dimension: 'habitat_construccion',
    delta: -10,
    territorioTag: 'urban_heat',
    condicion: () => true,
    razon: 'Isla de calor urbana: el hábitat necesita sombra y vegetación.'
  },
  {
    id: 'terr_montana',
    dimension: 'biodiversidad_territorio',
    delta: 5,
    territorioTag: 'mountain',
    condicion: () => true,
    razon: 'Zona de montaña: valor ecológico y potencial de restauración.'
  },
  {
    id: 'terr_vientos_fuertes',
    dimension: 'biodiversidad_territorio',
    delta: -5,
    territorioTag: 'strong_winds',
    condicion: () => true,
    razon: 'Vientos fuertes (Zonda): sin cortavientos vegetal, el lugar pierde humedad, suelo y biodiversidad.'
  }
];

export const DIMENSIONES_BASE = [
  'agua',
  'suelo_alimentos',
  'biodiversidad_territorio',
  'energia_clima',
  'habitat_construccion',
  'residuos_circularidad',
  'economia_produccion',
  'comunidad_gobernanza',
  'salud_cultura_bienestar'
];

export const PUNTAJE_BASE = 50;
