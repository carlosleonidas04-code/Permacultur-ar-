/**
 * Capa de acceso a la API v1 (services/api, prefijo /v1).
 * IT0-3b: token en localStorage (simplificación documentada; httpOnly cookie
 * con proxy queda para una iteración posterior del plan de seguridad).
 */

import type { ResultadoDiagnostico } from '@permacultur-ar/shared';

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1';

const TOKEN_KEY = 'pa_auth_token';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
  }
}

export function tokenGuardado(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function guardarToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  if (token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_KEY);
  }
}

interface OpcionesApi {
  method?: 'GET' | 'POST';
  body?: unknown;
  auth?: boolean;
}

export async function api<T>(path: string, opciones: OpcionesApi = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (opciones.body !== undefined) headers['Content-Type'] = 'application/json';
  if (opciones.auth) {
    const token = tokenGuardado();
    if (!token) throw new ApiError('Necesitás iniciar sesión.', 401);
    headers.Authorization = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${API_BASE}${path}`, {
    method: opciones.method ?? 'GET',
    headers,
    body: opciones.body !== undefined ? JSON.stringify(opciones.body) : undefined
  });

  const texto = await respuesta.text();
  const datos = texto ? (JSON.parse(texto) as unknown) : null;
  if (!respuesta.ok) {
    const mensaje =
      (datos as { message?: string | string[] } | null)?.message != null
        ? Array.isArray((datos as { message: string | string[] }).message)
          ? (datos as { message: string[] }).message.join(' ')
          : String((datos as { message: string }).message)
        : 'Algo no salió como esperábamos. Probá de nuevo.';
    throw new ApiError(mensaje, respuesta.status);
  }
  return datos as T;
}

// ============================================================
// Tipos de la API v1 usados por la UI
// ============================================================

export interface UsuarioPublico {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
}

export interface SesionAuth {
  user: UsuarioPublico;
  accessToken: string;
  refreshToken: string;
}

export interface Pregunta {
  key: string;
  label: string;
  options: string[];
}

export interface PlantillaDiagnostico {
  id: string;
  name: string;
  audience: string;
  version: number;
  questions: Pregunta[];
}

export interface Accion {
  id: string;
  title: string;
  description: string | null;
  dimensionCode: string | null;
  estimatedMinutes: number | null;
  difficulty: string;
  metricCode: string | null;
  defaultAmount: number | null;
}

export interface Etapa {
  id: string;
  stepNumber: number;
  title: string;
  description: string | null;
  estimatedMinutes: number | null;
  actions: Accion[];
}

export interface Ruta {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  dimensionCode: string | null;
  audience: string;
  steps: Etapa[];
}

export interface Lugar {
  id: string;
  name: string;
  placeType: string;
  territorySlug: string;
  visibility: string;
  areaM2: number | null;
}

export interface MetricaImpacto {
  metricCode: string;
  metricName: string;
  unit: string;
  dimensionCode: string | null;
  confidenceLevel: string;
  total: number;
  registros: number;
}

export interface ResumenImpacto {
  userId: string;
  metrics: MetricaImpacto[];
  totalRegistros: number;
}

// ============================================================
// Llamadas concretas
// ============================================================

export function registrar(dto: {
  email: string;
  password: string;
  name: string;
  acceptedTerms: boolean;
}): Promise<SesionAuth> {
  return api<SesionAuth>('/auth/register', { method: 'POST', body: dto });
}

export function ingresar(dto: { email: string; password: string }): Promise<SesionAuth> {
  return api<SesionAuth>('/auth/login', { method: 'POST', body: dto });
}

export function listarPlantillas(): Promise<PlantillaDiagnostico[]> {
  return api<PlantillaDiagnostico[]>('/diagnostic-templates');
}

export function crearDiagnostico(dto: {
  templateId: string;
  placeId?: string;
}): Promise<{ id: string }> {
  return api<{ id: string }>('/diagnostics', { method: 'POST', body: dto, auth: true });
}

export function enviarDiagnostico(
  id: string,
  answers: Record<string, string>
): Promise<{ id: string; result: ResultadoDiagnostico | null }> {
  return api(`/diagnostics/${id}/submit`, { method: 'POST', body: { answers }, auth: true });
}

export function resultadoDiagnostico(id: string): Promise<ResultadoDiagnostico> {
  return api<ResultadoDiagnostico>(`/diagnostics/${id}/result`, { auth: true });
}

export function listarRutas(): Promise<Ruta[]> {
  return api<Ruta[]>('/paths');
}

export function crearLugar(dto: {
  name: string;
  placeType: string;
  territorySlug: string;
  areaM2?: number;
}): Promise<Lugar> {
  return api<Lugar>('/places', { method: 'POST', body: dto, auth: true });
}

export function crearAccionUsuario(dto: {
  actionId: string;
  pathId?: string;
}): Promise<{ id: string }> {
  return api<{ id: string }>('/user-actions', { method: 'POST', body: dto, auth: true });
}

export function completarAccionUsuario(
  id: string,
  evidence?: Record<string, unknown>
): Promise<{ id: string; status: string; impactRecord: unknown }> {
  return api(`/user-actions/${id}/complete`, {
    method: 'POST',
    body: { evidence },
    auth: true
  });
}

export function resumenImpacto(userId: string): Promise<ResumenImpacto> {
  return api<ResumenImpacto>(`/impact/user/${userId}/summary`, { auth: true });
}
