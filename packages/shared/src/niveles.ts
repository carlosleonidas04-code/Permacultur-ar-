/**
 * Niveles de madurez del Mapa Regenerativo.
 * Ref: docs/product/diagnostic-engine.md — el puntaje es una herramienta de
 * orientación, no una calificación moral ni una certificación ambiental.
 */

export type NivelMadurez = 'inicio' | 'en_desarrollo' | 'consolidado';

export interface NivelMadurezDef {
  nivel: NivelMadurez;
  etiqueta: string;
  min: number;
  max: number;
  color: string;
}

export const NIVELES_MADUREZ: NivelMadurezDef[] = [
  { nivel: 'inicio', etiqueta: 'Inicio', min: 0, max: 39, color: '#C75146' },
  { nivel: 'en_desarrollo', etiqueta: 'En desarrollo', min: 40, max: 69, color: '#E9A13B' },
  { nivel: 'consolidado', etiqueta: 'Consolidado', min: 70, max: 100, color: '#7FB069' }
];

export function nivelDeMadurez(puntaje: number): NivelMadurezDef {
  const nivel = NIVELES_MADUREZ.find((n) => puntaje >= n.min && puntaje <= n.max);
  return nivel ?? NIVELES_MADUREZ[0];
}
