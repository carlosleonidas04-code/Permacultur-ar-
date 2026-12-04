/**
 * Cliente de eventos de producto (IT0-7, issue #18).
 * Fire-and-forget: nunca bloquea la UI ni muestra errores.
 * Sin PII: sólo valores planos (string/number/boolean), ≤ 10 claves (lo
 * revalida el backend). Consentimiento: evento anónimo sin banner,
 * documentado en la política de privacidad (ratificado por la DH).
 * Retención backend: 90 días; la web no persiste nada del evento.
 */

import { API_BASE } from './api';

export type EventoProducto =
  | 'web_visit'
  | 'signup_completed'
  | 'place_created'
  | 'diagnostic_completed'
  | 'path_started'
  | 'action_completed'
  | 'impact_viewed';

export interface OpcionesTrack {
  /** Enviar sólo una vez por sesión (por evento + claveOnce). */
  once?: boolean;
  /** Clave para distinguir el "once" entre instancias (ej. slug de ruta). */
  claveOnce?: string;
}

export function track(
  evento: EventoProducto,
  payload?: Record<string, string | number | boolean>,
  opciones: OpcionesTrack = {}
): void {
  if (typeof window === 'undefined') return;
  const clave = opciones.claveOnce ? `${evento}:${opciones.claveOnce}` : evento;
  if (opciones.once) {
    const marca = `pa_ev_${clave}`;
    try {
      if (window.sessionStorage.getItem(marca)) return;
      window.sessionStorage.setItem(marca, '1');
    } catch {
      // storage bloqueado: el evento igual viaja
    }
  }
  const cuerpo = JSON.stringify({ event: evento, ...(payload ? { payload } : {}) });
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const ok = navigator.sendBeacon(
        `${API_BASE}/events`,
        new Blob([cuerpo], { type: 'application/json' })
      );
      if (ok) return;
    }
  } catch {
    // seguimos con fetch keepalive
  }
  try {
    void fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: cuerpo,
      keepalive: true
    });
  } catch {
    // fire-and-forget: el evento nunca rompe la experiencia
  }
}
