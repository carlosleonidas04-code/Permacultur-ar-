'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { ApiError, resultadoDiagnostico } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { FlorRegenerativa } from '@/components/FlorRegenerativa';
import { EmptyState } from '@/components/EmptyState';
import { dimensionName } from '@permacultur-ar/shared';
import type { ResultadoDiagnostico } from '@permacultur-ar/shared';

const RESULTADO_KEY = 'pa_resultado_diagnostico';

function MiMapaInterior() {
  const router = useRouter();
  const { usuario, listo } = useAuth();
  const params = useSearchParams();
  const id = params.get('id');
  const [resultado, setResultado] = useState<ResultadoDiagnostico | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (listo && !usuario) router.replace('/ingresar');
  }, [listo, usuario, router]);

  useEffect(() => {
    let activo = true;
    (async () => {
      // Prioridad: resultado del servidor por id; fallback: último resultado local.
      if (id) {
        try {
          const res = await resultadoDiagnostico(id);
          if (!activo) return;
          setResultado(res);
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(RESULTADO_KEY, JSON.stringify(res));
          }
          setCargando(false);
          return;
        } catch {
          // sigue al fallback local
        }
      }
      const local = typeof window !== 'undefined' ? window.localStorage.getItem(RESULTADO_KEY) : null;
      if (local) {
        try {
          setResultado(JSON.parse(local) as ResultadoDiagnostico);
        } catch {
          setError('No pudimos leer tu resultado. Volvé a hacer el diagnóstico.');
        }
      } else if (activo) {
        setError('Todavía no conocemos tu lugar.');
      }
      if (activo) setCargando(false);
    })();
    return () => {
      activo = false;
    };
  }, [id, router]);

  if (cargando) return <p className="py-10 text-center text-sm text-carbon/60">Abriendo tu mapa…</p>;

  if (!resultado) {
    return (
      <div className="py-6">
        <h1 className="mb-4 text-2xl font-bold text-primario">Tu Mapa Regenerativo</h1>
        <EmptyState
          mensaje={error ?? 'Todavía no conocemos tu lugar.'}
          accion="Hacé el diagnóstico en 5 minutos"
          href="/diagnostico"
        />
      </div>
    );
  }

  const menor = [...Object.entries(resultado.puntajes)].sort((a, b) => a[1] - b[1])[0]?.[0] ?? null;

  return (
    <div className="space-y-8 py-4">
      <header className="space-y-1 text-center">
        <h1 className="text-2xl font-bold text-primario">Tu Mapa Regenerativo</h1>
        <p className="text-sm text-carbon/70">
          Un mapa de oportunidades, no una nota. Cada pétalo es una dimensión de tu lugar.
        </p>
      </header>

      <FlorRegenerativa puntajes={resultado.puntajes} destacada={menor} />

      {resultado.fortalezas.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-carbon">Fortalezas</h2>
          <p className="text-sm text-carbon/80">{resultado.fortalezas.map(dimensionName).join(' · ')}</p>
        </section>
      )}

      {resultado.riesgos.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-carbon">Para atender</h2>
          <p className="text-sm text-carbon/80">{resultado.riesgos.map(dimensionName).join(' · ')}</p>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-carbon">Oportunidades</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-carbon/80">
          {resultado.oportunidades.map((codigo) => (
            <li key={codigo}>{dimensionName(codigo)}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-carbon">Por qué vemos esto</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-carbon/80">
          {resultado.razones.slice(0, 6).map((razon) => (
            <li key={razon}>{razon}</li>
          ))}
        </ul>
      </section>

      {resultado.rutasRecomendadas.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-carbon">Rutas recomendadas para tu lugar</h2>
          <ul className="space-y-3">
            {resultado.rutasRecomendadas.slice(0, 3).map((ruta) => (
              <li key={ruta.id} className="rounded-card border border-carbon/10 bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <Link href={`/rutas/${ruta.slug}`} className="font-semibold text-primario underline">
                    {ruta.title}
                  </Link>
                  <span className="text-xs text-carbon/50">{dimensionName(ruta.dimensionCode)}</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-carbon/75">
                  {ruta.razones.map((razon) => (
                    <li key={razon}>{razon}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="text-center">
        <Link
          href="/rutas"
          className="inline-block rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90"
        >
          Ver todas las rutas
        </Link>
      </div>
    </div>
  );
}

export default function MiMapa() {
  return (
    <Suspense fallback={<p className="py-10 text-center text-sm text-carbon/60">Abriendo tu mapa…</p>}>
      <MiMapaInterior />
    </Suspense>
  );
}
