'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ApiError,
  completarAccionUsuario,
  crearAccionUsuario,
  listarRutas,
  type Accion
} from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { track } from '@/lib/events';
import { DimensionBadge } from '@/components/DimensionBadge';

const DIFICULTAD: Record<string, string> = {
  facil: 'Fácil',
  medio: 'Media',
  avanzado: 'Avanzada'
};

const RUTA_KEY = 'pa_ruta_actual';

/** Acción concreta: convertir una intención en una tarea ejecutable. */
export default function DetalleAccion() {
  const params = useParams<{ actionId: string }>();
  const router = useRouter();
  const { usuario, listo } = useAuth();
  const [accion, setAccion] = useState<Accion | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [iniciadaId, setIniciadaId] = useState<string | null>(null);
  const [notas, setNotas] = useState('');
  const [cargando2, setCargando2] = useState(false);
  const [hecha, setHecha] = useState(false);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const rutas = await listarRutas();
        if (!activo) return;
        for (const ruta of rutas) {
          for (const etapa of ruta.steps ?? []) {
            const encontrada = (etapa.actions ?? []).find((a) => a.id === params.actionId);
            if (encontrada) {
              setAccion(encontrada);
              if (typeof window !== 'undefined') window.localStorage.setItem(RUTA_KEY, ruta.id);
            }
          }
        }
      } catch {
        if (activo) setError('No pudimos cargar la acción. Verificá tu conexión.');
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, [params.actionId]);

  async function iniciar() {
    setError(null);
    setCargando2(true);
    try {
      const pathId = typeof window !== 'undefined' ? window.localStorage.getItem(RUTA_KEY) ?? undefined : undefined;
      const { id } = await crearAccionUsuario({
        actionId: params.actionId,
        ...(pathId ? { pathId } : {})
      });
      setIniciadaId(id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Algo no salió como esperábamos. Probá de nuevo.');
    } finally {
      setCargando2(false);
    }
  }

  async function completar() {
    if (!iniciadaId) return;
    setError(null);
    setCargando2(true);
    try {
      await completarAccionUsuario(iniciadaId, notas ? { notas } : undefined);
      setHecha(true);
      track('action_completed', accion?.metricCode ? { metricCode: accion.metricCode } : undefined);
      router.push('/impacto');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Algo no salió como esperábamos. Probá de nuevo.');
    } finally {
      setCargando2(false);
    }
  }

  if (cargando) return <p className="py-10 text-center text-sm text-carbon/60">Cargando acción…</p>;

  if (!accion) {
    return (
      <div className="py-10 text-center space-y-4">
        <p className="text-carbon/80">{error ?? 'No encontramos esa acción.'}</p>
        <Link href="/rutas" className="inline-block rounded-boton bg-primario px-5 py-3 text-sm font-semibold text-white">
          Ver rutas
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-5 py-4">
      <header className="space-y-2">
        <Link href="/rutas" className="text-sm text-carbon/60 underline">
          ← Volver a rutas
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-primario">{accion.title}</h1>
          {accion.dimensionCode && <DimensionBadge codigo={accion.dimensionCode} />}
        </div>
        <p className="text-xs text-carbon/60">
          {accion.estimatedMinutes ? `≈ ${accion.estimatedMinutes} min` : 'A tu ritmo'}
          {accion.difficulty ? ` · Dificultad: ${DIFICULTAD[accion.difficulty] ?? accion.difficulty}` : ''}
        </p>
      </header>

      {accion.description && (
        <section className="rounded-card border border-carbon/10 bg-white p-5">
          <h2 className="mb-1 font-semibold text-carbon">¿Por qué importa?</h2>
          <p className="text-sm text-carbon/80">{accion.description}</p>
        </section>
      )}

      {error && <p className="rounded-boton bg-terracota/10 px-3 py-2 text-sm text-terracota">{error}</p>}

      {hecha && (
        <p className="rounded-card bg-brote/15 px-4 py-3 text-sm text-carbon">
          ¡Bien ahí! Tu avance quedó registrado. Tu impacto se actualiza con lo que
          registrás: es una estimación, no un veredicto.
        </p>
      )}

      {!usuario ? (
        <div className="rounded-card border border-dashed border-primario/30 bg-white p-5 text-center">
          <p className="text-sm text-carbon/80">Iniciá sesión para registrar tu avance.</p>
          <Link
            href="/ingresar"
            className="mt-3 inline-block rounded-boton bg-primario px-5 py-3 text-sm font-semibold text-white"
          >
            Ingresar
          </Link>
        </div>
      ) : !iniciadaId ? (
        <button
          type="button"
          onClick={iniciar}
          disabled={cargando2}
          className="w-full rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {cargando2 ? 'Preparando…' : 'Comenzar esta acción'}
        </button>
      ) : (
        <section className="space-y-3 rounded-card border border-carbon/10 bg-white p-5">
          <h2 className="font-semibold text-carbon">Registrá tu avance</h2>
          <p className="text-xs text-carbon/60">
            Sin presión: lo que registres alimenta tu impacto como estimación self_reported.
          </p>
          <label htmlFor="notas" className="block text-sm font-medium text-carbon">
            Notas (opcional): qué hiciste, qué aprendiste, cuánto mediste.
          </label>
          <textarea
            id="notas"
            rows={3}
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
            placeholder="Ej.: cubrí 12 m² con hojas secas y restos de poda."
          />
          <button
            type="button"
            onClick={completar}
            disabled={cargando2}
            className="w-full rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {cargando2 ? 'Registrando…' : 'Marcar como realizada'}
          </button>
        </section>
      )}
    </div>
  );
}
