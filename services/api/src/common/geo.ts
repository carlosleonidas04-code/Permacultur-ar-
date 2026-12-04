/**
 * Privacidad territorial (regla 7 de docs/architecture/data-model.md):
 * la ubicación exacta nunca se expone; el mapa público usa la geometría
 * aproximada (redondeo a 2 decimales, ~1,1 km).
 */
export function aproximarGeometria(lat: number, lon: number): { lat: number; lon: number } {
  const r = (n: number) => Math.round(n * 100) / 100;
  return { lat: r(lat), lon: r(lon) };
}
