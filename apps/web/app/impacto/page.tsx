'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ApiError, resumenImpacto, type ResumenImpacto } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { track } from '@/lib/events';
import { ImpactStat } from '@/components/ImpactStat';
import { EmptyState } from '@/components/EmptyState';

/** Panel de impacto personal: métricas con unidad, período y confianza. */
export default function Impacto() {
  const router = useRouter();
  const { usuario, listo } = useAuth();
  const [resumen, setResumen] = useState<ResumenImpacto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (listo && !usuario) router.replace('/ingresar');
  }, [listo, usuario, router]);

  // impact_viewed: una vez por sesión (issue #18).
  useEffect(() => {
    track('impact_viewed', undefined, { once: true });
  }, []);

  useEffect(() => {
    if (!usuario) return;
    let activo = true;
    (async () => {
      try {
        const datos = await resumenImpacto(usuario.id);
        if (activo) setResumen(datos);
      } catch (err) {
        if (activo) {
          setError(
            err instanceof ApiError && err.status === 403
              ? 'Sólo podés ver tu propio resumen de impacto.'
              : 'No pudimos cargar tu impacto. Verificá tu conexión.'
          );
        }
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, [usuario]);

  if (cargando || !listo) {
    return <p className="py-10 text-center text-sm text-carbon/60">Cargando tu impacto…</p>;
  }

  return (
    <div className="space-y-6 py-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-primario">Tu impacto</h1>
        <p className="text-sm text-carbon/70">
          Estimaciones basadas en tus registros. Cada métrica declara su método: sin
          promesas exageradas.
        </p>
      </header>

      {error && <p className="rounded-card bg-terracota/10 px-4 py-3 text-sm text-terracota">{error}</p>}

      {resumen && resumen.metrics.length === 0 && (
        <EmptyState
          mensaje="Todavía no registraste avances."
          accion="Completá tu primera acción"
          href="/rutas"
        />
      )}

      {resumen && resumen.metrics.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {resumen.metrics.map((metrica) => (
              <ImpactStat key={metrica.metricCode} metrica={metrica} />
            ))}
          </div>
          <p className="text-center text-xs text-carbon/50">
            {resumen.totalRegistros} {resumen.totalRegistros === 1 ? 'acción registrada' : 'acciones registradas'} en total.
          </p>
        </>
      )}
    </div>
  );
}
