import { BadRequestException } from '@nestjs/common';
import { AnalyticsService, construirFunnel, normalizarPayload, validarRango } from './analytics.service';
import { EVENTOS_EMBUDO } from './eventos';

/**
 * Tests de comportamiento del analytics mínimo (issue #18).
 * La regla clave del método: null ≠ 0 en los días sin datos.
 */

describe('Analytics — registrar', () => {
  const armarServicio = (registrados: unknown[][]) => {
    const database = {
      db: {
        insert: () => ({ values: async (vals: unknown) => { registrados.push([vals]); return []; } }),
        delete: () => ({ where: async () => [] })
      }
    };
    return new AnalyticsService(database as never);
  };

  beforeEach(() => {
    AnalyticsService.ultimaPurga = Date.now(); // no purgar en tests
  });

  it('acepta un evento válido sin payload y lo deja anónimo sin sesión', async () => {
    const registrados: unknown[][] = [];
    const servicio = armarServicio(registrados);
    const r = await servicio.registrar(null, { event: 'web_visit' });
    expect(r).toEqual({ ok: true });
    expect(registrados[0][0]).toMatchObject({ event: 'web_visit' });
  });

  it('rechaza un payload con valores anidados (sin PII, plano sólo)', async () => {
    const servicio = armarServicio([]);
    await expect(
      servicio.registrar(null, { event: 'signup_completed', payload: { anidado: { a: 1 } } })
    ).rejects.toThrow(BadRequestException);
  });

  it('rechaza un payload mayor a 1 KB', async () => {
    const servicio = armarServicio([]);
    await expect(
      servicio.registrar(null, { event: 'web_visit', payload: { notas: 'x'.repeat(1100) } })
    ).rejects.toThrow(BadRequestException);
  });

  it('rechaza un evento fuera del catálogo', async () => {
    const servicio = armarServicio([]);
    await expect(
      servicio.registrar(null, { event: 'screen_view' } as never)
    ).rejects.toThrow(BadRequestException);
  });
});

describe('Analytics — construirFunnel (null ≠ 0)', () => {
  const from = '2026-12-01';
  const to = '2026-12-03';

  it('reporta null para un día sin datos del evento, nunca 0', () => {
    const f = construirFunnel([{ event: 'web_visit', date: '2026-12-02', count: 3 }], from, to);
    const dia1 = f.dias.find((d) => d.date === '2026-12-01');
    expect(dia1?.eventos.web_visit).toBeNull();
    const dia2 = f.dias.find((d) => d.date === '2026-12-02');
    expect(dia2?.eventos.web_visit).toBe(3);
  });

  it('acumula totales por evento y calcula conversión paso a paso', () => {
    const f = construirFunnel(
      [
        { event: 'web_visit', date: '2026-12-01', count: 10 },
        { event: 'signup_completed', date: '2026-12-02', count: 5 }
      ],
      from,
      to
    );
    const visita = f.pasos.find((p) => p.event === 'web_visit');
    const registro = f.pasos.find((p) => p.event === 'signup_completed');
    expect(visita?.total).toBe(10);
    expect(visita?.conversionPasoAnterior).toBeNull(); // primer paso no tiene base
    expect(registro?.total).toBe(5);
    expect(registro?.conversionPasoAnterior).toBe(0.5);
  });

  it('deja la conversión en null cuando el paso anterior es cero', () => {
    const f = construirFunnel(
      [
        { event: 'web_visit', date: '2026-12-01', count: 0 },
        { event: 'signup_completed', date: '2026-12-01', count: 2 }
      ],
      from,
      to
    );
    const visita = f.pasos.find((p) => p.event === 'web_visit');
    const registro = f.pasos.find((p) => p.event === 'signup_completed');
    expect(visita?.total).toBe(0);
    expect(registro?.conversionPasoAnterior).toBeNull();
  });

  it('cubre los 7 eventos del embudo en orden', () => {
    const f = construirFunnel([], from, to);
    expect(f.pasos.map((p) => p.event)).toEqual([...EVENTOS_EMBUDO]);
  });
});

describe('Analytics — utilidades', () => {
  it('normalizarPayload descarta null/undefined y devuelve null si queda vacío', () => {
    expect(normalizarPayload({ a: 'x', b: null, c: undefined, d: 2 })).toEqual({ a: 'x', d: 2 });
    expect(normalizarPayload({ b: null })).toBeNull();
    expect(normalizarPayload(undefined)).toBeNull();
  });

  it('validarRango completa el rango por defecto (30 días) y valida el orden', () => {
    const r = validarRango(undefined, undefined);
    expect(new Date(r.to).getTime()).toBeGreaterThanOrEqual(new Date(r.from).getTime());
    expect(() => validarRango('2026-12-10', '2026-12-01')).toThrow(BadRequestException);
    expect(validarRango('2026-11-01', '2026-11-30')).toEqual({ from: '2026-11-01', to: '2026-11-30' });
  });
});
