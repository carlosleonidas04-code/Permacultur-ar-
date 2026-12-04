/**
 * Motor de diagnóstico y recomendación — v1.1 (IT0-6).
 * Ref: docs/product/diagnostic-engine.md
 *
 * Funciones PURAS (sin acceso a base): se testean en engine.spec.ts y son
 * consumidas por DiagnosticsService en el submit del diagnóstico.
 *
 * Novedades v1.1 (issue #16): reglas alineadas al doc (agua municipal,
 * mountain, compostera en suelo), las 4 reglas de recomendación nominadas
 * como señales explicables con prioridad, y VERSION_MOTOR persistida en el
 * snapshot para trazabilidad.
 */

import {
  AJUSTES_TERRITORIALES_V11,
  DIMENSIONES_BASE,
  PUNTAJE_BASE,
  REGLAS_V11
} from './reglas';

export const VERSION_MOTOR = 'v1.1';

export type Respuestas = Record<string, string>;

export interface Puntajes {
  puntajes: Record<string, number>;
  fortalezas: string[];
  riesgos: string[];
  oportunidades: string[];
  razones: string[];
}

export interface RutaCandidata {
  id: string;
  slug: string;
  title: string;
  dimensionCode: string;
  description?: string;
}

/** Señal de las reglas de recomendación nominadas del doc (regla 3: explicable). */
export interface Senal {
  prioridad: 'alta' | 'media';
  razones: string[];
}

export interface RutaRecomendada extends RutaCandidata {
  prioridad?: 'alta' | 'media';
  razones: string[];
}

export const LIMITE_FORTALEZA = 70;
export const LIMITE_RIESGO = 40;

function clamp0a100(valor: number): number {
  return Math.max(0, Math.min(100, Math.round(valor)));
}

/**
 * Calcula puntajes 0-100 por dimensión, con fortalezas, riesgos,
 * oportunidades y razones visibles de las reglas que dispararon.
 * El puntaje base es 50 y cada regla aporta su delta (positivo o negativo).
 */
export function calcularPuntajes(
  respuestas: Respuestas,
  tagsTerritorio: string[] = []
): Puntajes {
  const puntajes: Record<string, number> = {};
  for (const dimension of DIMENSIONES_BASE) {
    puntajes[dimension] = PUNTAJE_BASE;
  }

  const razones: string[] = [];

  for (const regla of REGLAS_V11) {
    if (!regla.respuestaKey) continue;
    if (regla.condicion(respuestas[regla.respuestaKey])) {
      puntajes[regla.dimension] += regla.delta;
      razones.push(regla.razon);
    }
  }

  for (const ajuste of AJUSTES_TERRITORIALES_V11) {
    if (ajuste.territorioTag && tagsTerritorio.includes(ajuste.territorioTag)) {
      puntajes[ajuste.dimension] += ajuste.delta;
      razones.push(ajuste.razon);
    }
  }

  for (const dimension of DIMENSIONES_BASE) {
    puntajes[dimension] = clamp0a100(puntajes[dimension]);
  }

  const fortalezas = DIMENSIONES_BASE.filter((d) => puntajes[d] >= LIMITE_FORTALEZA);
  const riesgos = DIMENSIONES_BASE.filter((d) => puntajes[d] <= LIMITE_RIESGO);
  const oportunidades = [...DIMENSIONES_BASE]
    .sort((a, b) => puntajes[a] - puntajes[b])
    .slice(0, 3);

  return { puntajes, fortalezas, riesgos, oportunidades, razones };
}

/**
 * Las 4 reglas de recomendación nominadas del doc, como señales explicables:
 * 1. agua prioritaria en zona árida (riego no optimizado) → ruta de agua.
 * 2. compostaje como puerta de entrada (orgánicos sin separar) → ruta de suelo.
 * 3. energía solar con alta radiación e interés declarado → ruta de energía.
 * 4. activación comunitaria (participación previa) → ruta de circularidad.
 * No son deterministas: el usuario puede elegir otra ruta (regla de diseño).
 */
export function senalesRecomendacion(
  respuestas: Respuestas,
  tagsTerritorio: string[] = [],
  rutas: RutaCandidata[] = []
): Record<string, Senal> {
  const senales: Record<string, Senal> = {};
  const rutaPorDimension = (codigo: string): RutaCandidata | undefined =>
    rutas.find((r) => r.dimensionCode === codigo);

  const rutaAgua = rutaPorDimension('agua');
  if (
    rutaAgua &&
    tagsTerritorio.includes('arid') &&
    respuestas['irrigation_method'] &&
    respuestas['irrigation_method'] !== 'goteo' &&
    respuestas['irrigation_method'] !== 'no_riego'
  ) {
    senales[rutaAgua.id] = {
      prioridad: 'alta',
      razones: [
        'Estás en una zona árida y tu riego no está optimizado.',
        'Esta ruta tiene bajo costo inicial.'
      ]
    };
  }

  const rutaSuelo = rutaPorDimension('suelo_alimentos');
  if (rutaSuelo && respuestas['organic_separation'] === 'no') {
    senales[rutaSuelo.id] = {
      prioridad: 'alta',
      razones: [
        'Tenés residuos orgánicos que pueden transformarse en fertilidad.',
        'El compostaje es la puerta de entrada de bajo costo.'
      ]
    };
  }

  const rutaEnergia = rutaPorDimension('energia_clima');
  if (rutaEnergia && respuestas['sun_hours'] === 'mas_6' && respuestas['priorities'] === 'energia') {
    senales[rutaEnergia.id] = {
      prioridad: 'media',
      razones: [
        'Alta radiación solar en tu zona.',
        'Conviene reducir la demanda antes de invertir en generación.'
      ]
    };
  }

  const rutaCircular = rutaPorDimension('residuos_circularidad');
  if (rutaCircular && respuestas['community_participation'] === 'frecuente') {
    senales[rutaCircular.id] = {
      prioridad: 'alta',
      razones: [
        'Ya participás en actividades comunitarias: hay base colectiva.',
        'El impacto es mayor cuando se hace en red.'
      ]
    };
  }

  return senales;
}

/**
 * Ordena rutas candidatas por impacto esperado. Orden de prioridad:
 * 1) señal alta, 2) prioridad declarada por el usuario, 3) señal media,
 * 4) resto por puntaje ascendente (más urgente primero).
 * Siempre con razones visibles (regla 3: recomendación explicable; el usuario
 * elige, el motor no decide).
 */
export function recomendarRutas(
  puntajes: Record<string, number>,
  rutas: RutaCandidata[],
  prioridades: string[] = [],
  senales: Record<string, Senal> = {}
): RutaRecomendada[] {
  const prioridadSet = new Set(prioridades);
  const rangoDe = (ruta: RutaCandidata): number => {
    const senal = senales[ruta.id];
    if (senal?.prioridad === 'alta') return 0;
    if (prioridadSet.has(ruta.dimensionCode)) return 1;
    if (senal?.prioridad === 'media') return 2;
    return 3;
  };

  const ordenadas = [...rutas].sort((a, b) => {
    const rangoA = rangoDe(a);
    const rangoB = rangoDe(b);
    if (rangoA !== rangoB) return rangoA - rangoB;
    return (
      (puntajes[a.dimensionCode] ?? PUNTAJE_BASE) -
      (puntajes[b.dimensionCode] ?? PUNTAJE_BASE)
    );
  });

  return ordenadas.map((ruta) => {
    const senal = senales[ruta.id];
    const razones: string[] = [...(senal?.razones ?? [])];
    if (prioridadSet.has(ruta.dimensionCode) && !senal) {
      razones.push(`"${ruta.title}" apunta a una de tus prioridades declaradas.`);
    }
    if (razones.length === 0) {
      razones.push(`"${ruta.title}" refuerza ${ruta.dimensionCode}, donde hay margen de mejora.`);
    }
    razones.push(
      `Puntaje actual en ${ruta.dimensionCode}: ${puntajes[ruta.dimensionCode] ?? PUNTAJE_BASE}/100.`
    );

    return { ...ruta, prioridad: senal?.prioridad, razones };
  });
}
