/**
 * Tipos del resultado del motor de diagnóstico.
 * Espejo del resultado que produce services/api/src/engine/engine.ts y que
 * persiste DiagnosticsService en diagnostics.result (snapshot del submit).
 * La extracción del motor mismo queda para cuando la web consuma reglas
 * directamente (decisión documentada en épica #1 y PR #9).
 */

export type Respuestas = Record<string, string>;

export interface RutaRecomendada {
  id: string;
  slug: string;
  title: string;
  dimensionCode: string;
  description?: string;
  razones: string[];
}

export interface ResultadoDiagnostico {
  puntajes: Record<string, number>;
  fortalezas: string[];
  riesgos: string[];
  oportunidades: string[];
  razones: string[];
  rutasRecomendadas: RutaRecomendada[];
}
