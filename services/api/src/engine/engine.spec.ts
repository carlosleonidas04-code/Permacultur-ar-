/**
 * Tests del motor (funciones puras, sin base de datos).
 * Ref: docs/product/diagnostic-engine.md — se aserta COMPORTAMIENTO
 * (dirección del cambio, orden, límites), no números exactos del doc.
 */

import {
  calcularPuntajes,
  recomendarRutas,
  senalesRecomendacion,
  VERSION_MOTOR,
  RutaCandidata
} from './engine';
import { DIMENSIONES_BASE, PUNTAJE_BASE } from './reglas';

const RUTAS: RutaCandidata[] = [
  { id: 'path_agua_que_vuelve_v1', slug: 'agua-que-vuelve', title: 'Agua que vuelve', dimensionCode: 'agua' },
  { id: 'path_suelo_vivo_v1', slug: 'suelo-vivo', title: 'Suelo vivo', dimensionCode: 'suelo_alimentos' },
  {
    id: 'path_barrio_circular_v1',
    slug: 'barrio-circular',
    title: 'Barrio circular',
    dimensionCode: 'residuos_circularidad'
  },
  {
    id: 'path_disena_tu_lugar_v1',
    slug: 'disena-tu-lugar',
    title: 'Diseñá tu lugar',
    dimensionCode: 'biodiversidad_territorio'
  }
];

describe('Motor de diagnóstico v1.2 (IT0-3 + IT0-6 + IT0-8)', () => {
  it('declara su versión para trazabilidad (regla: guardar versión del motor)', () => {
    expect(VERSION_MOTOR).toBe('v1.2');
  });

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

  it('agua por red municipal levanta el puntaje de agua por encima de la base (regla del doc)', () => {
    const { puntajes } = calcularPuntajes({ water_source: 'red_municipal' });
    expect(puntajes.agua).toBeGreaterThan(PUNTAJE_BASE);
  });

  it('el ajuste territorial árido baja el puntaje de agua respecto a un territorio sin etiquetas', () => {
    const conEtiquetas = calcularPuntajes({}, ['arid', 'irrigated_valley']);
    const sinEtiquetas = calcularPuntajes({}, []);
    expect(conEtiquetas.puntajes.agua).toBeLessThan(sinEtiquetas.puntajes.agua);
  });

  it('la etiqueta mountain sube biodiversidad y territorio (v1.1)', () => {
    const conMontana = calcularPuntajes({}, ['mountain']);
    const sinMontana = calcularPuntajes({}, []);
    expect(conMontana.puntajes.biodiversidad_territorio).toBeGreaterThan(
      sinMontana.puntajes.biodiversidad_territorio
    );
  });

  it('la etiqueta strong_winds (Zonda) baja biodiversidad y territorio (v1.2)', () => {
    const conZonda = calcularPuntajes({}, ['strong_winds']);
    const sinZonda = calcularPuntajes({}, []);
    expect(conZonda.puntajes.biodiversidad_territorio).toBeLessThan(
      sinZonda.puntajes.biodiversidad_territorio
    );
  });

  it('separar orgánicos levanta residuos y la compostera levanta suelo y alimentos (v1.1)', () => {
    const buenCiclo = calcularPuntajes({ organic_separation: 'si', compost: 'si' });
    const malCiclo = calcularPuntajes({ organic_separation: 'no', compost: 'no' });
    expect(buenCiclo.puntajes.residuos_circularidad).toBeGreaterThan(
      malCiclo.puntajes.residuos_circularidad
    );
    expect(buenCiclo.puntajes.suelo_alimentos).toBeGreaterThan(PUNTAJE_BASE);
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
    const recomendadas = recomendarRutas({ agua: 30, suelo_alimentos: 80 }, RUTAS, ['agua']);
    expect(recomendadas[0].dimensionCode).toBe('agua');
    for (const ruta of recomendadas) {
      expect(ruta.razones.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('a igual prioridad, se recomienda primero la dimensión con menor puntaje', () => {
    const recomendadas = recomendarRutas({ agua: 30, suelo_alimentos: 80 }, RUTAS, []);
    expect(recomendadas[0].dimensionCode).toBe('agua');
  });

  describe('señales de recomendación (reglas nominadas del doc)', () => {
    it('zona árida + riego no optimizado dispara la señal de agua con prioridad alta', () => {
      const senales = senalesRecomendacion(
        { irrigation_method: 'manguera_manual' },
        ['arid'],
        RUTAS
      );
      expect(senales['path_agua_que_vuelve_v1']?.prioridad).toBe('alta');
      expect(senales['path_agua_que_vuelve_v1']?.razones.length).toBeGreaterThanOrEqual(2);
    });

    it('goteo en zona árida NO dispara la señal (el riego ya está optimizado)', () => {
      const senales = senalesRecomendacion({ irrigation_method: 'goteo' }, ['arid'], RUTAS);
      expect(senales['path_agua_que_vuelve_v1']).toBeUndefined();
    });

    it('orgánicos sin separar dispara la señal de compostaje como puerta de entrada', () => {
      const senales = senalesRecomendacion({ organic_separation: 'no' }, [], RUTAS);
      expect(senales['path_suelo_vivo_v1']?.prioridad).toBe('alta');
    });

    it('participación frecuente dispara la señal de activación comunitaria', () => {
      const senales = senalesRecomendacion({ community_participation: 'frecuente' }, [], RUTAS);
      expect(senales['path_barrio_circular_v1']?.prioridad).toBe('alta');
    });

    it('viento fuerte (Zonda) + lugar sin vegetación dispara la señal de diseño (v1.2)', () => {
      const senales = senalesRecomendacion({ garden: 'nada' }, ['strong_winds'], RUTAS);
      expect(senales['path_disena_tu_lugar_v1']?.prioridad).toBe('media');
      expect(senales['path_disena_tu_lugar_v1']?.razones.length).toBeGreaterThanOrEqual(2);
    });

    it('con cobertura vegetal no hay señal de diseño aunque haya Zonda (contraejemplo)', () => {
      const senales = senalesRecomendacion({ garden: 'huerta' }, ['strong_winds'], RUTAS);
      expect(senales['path_disena_tu_lugar_v1']).toBeUndefined();
    });

    it('la señal de prioridad alta vence a la prioridad declarada por el usuario', () => {
      const senales = senalesRecomendacion(
        { irrigation_method: 'manguera_manual' },
        ['arid'],
        RUTAS
      );
      const recomendadas = recomendarRutas(
        { agua: 60, suelo_alimentos: 20 },
        RUTAS,
        ['suelo_alimentos'],
        senales
      );
      expect(recomendadas[0].dimensionCode).toBe('agua');
      expect(recomendadas[0].prioridad).toBe('alta');
      // la ruta con menor puntaje y prioridad declarada va segunda
      expect(recomendadas[1].dimensionCode).toBe('suelo_alimentos');
    });
  });
});
