/**
 * Motor de diagnóstico y recomendación — IT0-3.
 * Ref: docs/product/diagnostic-engine.md
 *
 * Funciones PURAS (sin acceso a base): se testean en engine.spec.ts y son
 * consumidas por DiagnosticsService en el submit del diagnóstico.
 *
 * Decisión de diseño: v1 vive en services/api; la extracción a
 * packages/shared ocurre cuando la web consuma tipos y reglas directamente
 * (documentado en el issue #4).
 */

import {
  AJUSTES_TERRITORIALES_V1,
  DIMENSIONES_BASE,
  PUNTAJE_BASE,
  REGLAS_V1
} from './reglas';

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

export interface RutaRecomendada extends RutaCandidata {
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

  for (const regla of REGLAS_V1) {
    if (!regla.respuestaKey) continue;
    if (regla.condicion(respuestas[regla.respuestaKey])) {
      puntajes[regla.dimension] += regla.delta;
      razones.push(regla.razon);
    }
  }

  for (const ajuste of AJUSTES_TERRITORIALES_V1) {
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
 * Ordena rutas candidatas por impacto esperado: primero las rutas cuya
 * dimensión coincide con las prioridades del usuario, y dentro de cada
 * grupo, las de menor puntaje (más urgente primero). Siempre con razones
 * visibles (regla 3: recomendación explicable; el usuario elige, el motor
 * no decide).
 */
export function recomendarRutas(
  puntajes: Record<string, number>,
  rutas: RutaCandidata[],
  prioridades: string[] = []
): RutaRecomendada[] {
  const prioridadSet = new Set(prioridades);
  const ordenadas = [...rutas].sort((a, b) => {
    const aPrior = prioridadSet.has(a.dimensionCode) ? 0 : 1;
    const bPrior = prioridadSet.has(b.dimensionCode) ? 0 : 1;
    if (aPrior !== bPrior) return aPrior - bPrior;
    return (
      (puntajes[a.dimensionCode] ?? PUNTAJE_BASE) -
      (puntajes[b.dimensionCode] ?? PUNTAJE_BASE)
    );
  });

  return ordenadas.map((ruta) => ({
    ...ruta,
    razones: [
      prioridadSet.has(ruta.dimensionCode)
        ? `"${ruta.title}" apunta a una de tus prioridades declaradas.`
        : `"${ruta.title}" refuerza ${ruta.dimensionCode}, donde hay margen de mejora.`,
      `Puntaje actual en ${ruta.dimensionCode}: ${puntajes[ruta.dimensionCode] ?? PUNTAJE_BASE}/100.`
    ]
  }));
}
