/**
 * Catálogo de los 7 eventos del embudo del MVP (issue #18).
 * Meta: 500 registros · 60% completa diagnóstico · 40% completa una acción ·
 * 25% retención 30 días (docs/architecture/roadmap.md).
 *
 * Fuente única backend v1. La web usa literales equivalentes en
 * apps/web/lib/events.ts; consolidar en packages/shared cuando la API
 * consuma el paquete (requiere ajustar build, backlog #12).
 */

export const EVENTOS_EMBUDO = [
  'web_visit',
  'signup_completed',
  'place_created',
  'diagnostic_completed',
  'path_started',
  'action_completed',
  'impact_viewed'
] as const;

export type EventoEmbudo = (typeof EVENTOS_EMBUDO)[number];

export const NOMBRES_EVENTO: Record<EventoEmbudo, string> = {
  web_visit: 'Visita a la web',
  signup_completed: 'Registro completado',
  place_created: 'Lugar creado',
  diagnostic_completed: 'Diagnóstico completado',
  path_started: 'Ruta iniciada',
  action_completed: 'Acción completada',
  impact_viewed: 'Impacto consultado'
};

export function esEventoEmbudo(valor: string): valor is EventoEmbudo {
  return (EVENTOS_EMBUDO as readonly string[]).includes(valor);
}
