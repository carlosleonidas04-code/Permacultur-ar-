/**
 * Catálogo de las 9 dimensiones operativas — fuente compartida.
 * Ref: docs/product/dimensions.md, sistema de diseño (colores semánticos).
 * La misma definición alimenta los seeds de la API y la UI (Mapa Regenerativo).
 */

export interface Dimension {
  code: string;
  name: string;
  color: string;
  icon: string;
  sortOrder: number;
}

export const DIMENSIONES: Dimension[] = [
  { code: 'agua', name: 'Agua', color: '#2A6F97', icon: 'gota', sortOrder: 1 },
  { code: 'suelo_alimentos', name: 'Suelo y alimentos', color: '#7A5230', icon: 'brote', sortOrder: 2 },
  { code: 'biodiversidad_territorio', name: 'Biodiversidad y territorio', color: '#3E7C4F', icon: 'hoja', sortOrder: 3 },
  { code: 'energia_clima', name: 'Energía y clima', color: '#E9A13B', icon: 'sol', sortOrder: 4 },
  { code: 'habitat_construccion', name: 'Hábitat y construcción', color: '#8C6A4F', icon: 'casa', sortOrder: 5 },
  { code: 'residuos_circularidad', name: 'Residuos y circularidad', color: '#6C8E4E', icon: 'ciclo', sortOrder: 6 },
  { code: 'economia_produccion', name: 'Economía y producción', color: '#B07D2B', icon: 'manos', sortOrder: 7 },
  { code: 'comunidad_gobernanza', name: 'Comunidad y gobernanza', color: '#4C6FA5', icon: 'personas', sortOrder: 8 },
  { code: 'salud_cultura_bienestar', name: 'Salud, cultura y bienestar', color: '#9C5C8A', icon: 'flor', sortOrder: 9 }
];

export function dimension(code: string): Dimension | undefined {
  return DIMENSIONES.find((d) => d.code === code);
}

export function dimensionName(code: string): string {
  return dimension(code)?.name ?? code;
}

export function dimensionColor(code: string): string {
  return dimension(code)?.color ?? '#20241F';
}
