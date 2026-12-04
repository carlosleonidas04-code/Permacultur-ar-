/**
 * Tests del motor (funciones puras, sin base de datos).
 * Ref: docs/product/diagnostic-engine.md — se aserta COMPORTAMIENTO
 * (dirección del cambio, orden, límites), no números exactos del doc.
 */

import { calcularPuntajes, recomendarRutas, RutaCandidata } from './engine';
import { DIMENSIONES_BASE, PUNTAJE_BASE } from './reglas';

const RUTAS: RutaCandidata[] = [
  {
    id: 'path_agua_que_vuelve_v1',
    slug: 'agua-que-vuelve',
    title: 'Agua que vuelve',
    dimensionCode: 'agua'
  },
  {
    id: 'path_suelo_vivo_v1',
    slug: 'suelo-vivo',
    title: 'Suelo vivo',
    dimensionCode: 'suelo_alimentos'
  }
];

describe('Motor de diagnóstico (IT0-3)', () => {
  it('todos los puntajes quedan dentro de 0-100 y cubren las 9 dimensiones', () => {
    const { puntajes } = calcularPuntajes(
      { sun_hours: 'mas_6', compost: 'si', organic_separation: 'si' },
      ['arid', 'high_solar_radiation', 'irrigated_valley', 'urban_heat']
    );
    expect(Object.keys(puntajes).sort()).toEqual([...DIMENSIONES_BASE].sort());
    for (const valor of Object.values(puntajes)) {
      expect(valor).toBeGreaterThanOrEqual(0);
      expect(valor).toBeLessThanOrEqual(100);
    }
  });

  it('regar con goteo puntúa mejor en agua que regar con manguera', () => {
    const conGoteo = calcularPuntajes({ irrigation_method: 'goteo' });
    const conManguera = calcularPuntajes({ irrigation_method: 'manguera_manual' });
    expect(conGoteo.puntajes.agua).toBeGreaterThan(conManguera.puntajes.agua);
  });

  it('el ajuste territorial árido baja el puntaje de agua respecto a un territorio sin etiquetas', () => {
    const conEtiquetas = calcularPuntajes({}, ['arid', 'irrigated_valley']);
    const sinEtiquetas = calcularPuntajes({}, []);
    expect(conEtiquetas.puntajes.agua).toBeLessThan(sinEtiquetas.puntajes.agua);
  });

  it('separar orgánicos y compostar levanta residuos y circularidad; no hacerlo lo hunde', () => {
    const buenCiclo = calcularPuntajes({ organic_separation: 'si', compost: 'si' });
    const malCiclo = calcularPuntajes({ organic_separation: 'no', compost: 'no' });
    expect(buenCiclo.puntajes.residuos_circularidad).toBeGreaterThan(
      malCiclo.puntajes.residuos_circularidad
    );
    expect(buenCiclo.riesgos).not.toContain('residuos_circularidad');
    expect(malCiclo.riesgos).toContain('residuos_circularidad');
  });

  it('cada regla disparada deja una razón legible (regla 3: recomendación explicable)', () => {
    const { razones } = calcularPuntajes({ irrigation_method: 'manguera_manual' }, ['arid']);
    expect(razones.length).toBeGreaterThanOrEqual(2);
    for (const razon of razones) {
      expect(typeof razon).toBe('string');
      expect(razon.length).toBeGreaterThan(10);
    }
  });

  it('sin reglas disparadas, las dimensiones quedan en el puntaje base', () => {
    const { puntajes, razones } = calcularPuntajes({}, []);
    expect(razones).toEqual([]);
    for (const valor of Object.values(puntajes)) {
      expect(valor).toBe(PUNTAJE_BASE);
    }
  });

  it('las rutas recomendadas priorizan las dimensiones declaradas como prioridad', () => {
    const recomendadas = recomendarRutas(
      { agua: 30, suelo_alimentos: 80 },
      RUTAS,
      ['agua']
    );
    expect(recomendadas[0].dimensionCode).toBe('agua');
    for (const ruta of recomendadas) {
      expect(ruta.razones.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('a igual prioridad, se recomienda primero la dimensión con menor puntaje', () => {
    const recomendadas = recomendarRutas({ agua: 30, suelo_alimentos: 80 }, RUTAS, []);
    expect(recomendadas[0].dimensionCode).toBe('agua');
    expect(recomendadas[recomendadas.length - 1].dimensionCode).toBe('suelo_alimentos');
  });
});
