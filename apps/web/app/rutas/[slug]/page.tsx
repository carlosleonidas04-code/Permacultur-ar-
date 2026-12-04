'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { listarRutas, type Ruta } from '@/lib/api';
import { track } from '@/lib/events';
import { ActionCard } from '@/components/ActionCard';
import { DimensionBadge } from '@/components/DimensionBadge';

/** Detalle de ruta: propósito, etapas y acciones concretas. */
export default function DetalleRuta() {
  const params = useParams<{ slug: string }>();
  const [ruta, setRuta] = useState<Ruta | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const rutas = await listarRutas();
        if (!activo) return;
        setRuta(rutas.find((r) => r.slug === params.slug) ?? null);
      } catch {
        if (activo) setError('No pudimos cargar la ruta. Verificá tu conexión.');
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, [params.slug]);

  // path_started: una vez por sesión por ruta (issue #18).
  useEffect(() => {
    track('path_started', undefined, { once: true, claveOnce: params.slug });
  }, [params.slug]);

  if (cargando) return <p className="py-10 text-center text-sm text-carbon/60">Cargando ruta…</p>;

  if (!ruta) {
    return (
      <div className="py-10 text-center space-y-4">
        <p className="text-carbon/80">{error ?? 'No encontramos esa ruta.'}</p>
        <Link href="/rutas" className="inline-block rounded-boton bg-primario px-5 py-3 text-sm font-semibold text-white">
          Ver todas las rutas
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-4">
      <header className="space-y-2">
        <Link href="/rutas" className="text-sm text-carbon/60 underline">
          ← Rutas
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-primario">{ruta.title}</h1>
          {ruta.dimensionCode && <DimensionBadge codigo={ruta.dimensionCode} />}
        </div>
        {ruta.description && <p className="text-sm text-carbon/80">{ruta.description}</p>}
      </header>

      <ol className="space-y-4">
        {(ruta.steps ?? []).map((etapa) => (
          <li key={etapa.id} className="rounded-card border border-carbon/10 bg-white p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primario text-sm font-bold text-white">
                {etapa.stepNumber}
              </span>
              <div className="space-y-1.5">
                <h2 className="font-semibold text-carbon">{etapa.title}</h2>
                {etapa.description && <p className="text-sm text-carbon/75">{etapa.description}</p>}
                {etapa.estimatedMinutes != null && (
                  <p className="text-xs text-carbon/50">≈ {etapa.estimatedMinutes} min</p>
                )}
              </div>
            </div>

            {(etapa.actions ?? []).length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(etapa.actions ?? []).map((accion) => (
                  <ActionCard key={accion.id} accion={accion} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
