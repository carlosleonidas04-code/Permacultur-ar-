'use client';

import { useEffect, useState } from 'react';
import { listarRutas, type Ruta } from '@/lib/api';
import { PathCard } from '@/components/PathCard';
import { EmptyState } from '@/components/EmptyState';

/** Catálogo público de rutas: explorable sin cuenta. */
export default function Rutas() {
  const [rutas, setRutas] = useState<Ruta[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const datos = await listarRutas();
        if (activo) setRutas(datos);
      } catch {
        if (activo) setError('No pudimos cargar las rutas. Verificá tu conexión.');
      }
    })();
    return () => {
      activo = false;
    };
  }, []);

  return (
    <div className="space-y-6 py-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-primario">Rutas de práctica</h1>
        <p className="text-sm text-carbon/70">
          Cada ruta te lleva de una acción simple a un proyecto más completo. Empezá por la
          primera: menos de 30 minutos.
        </p>
      </header>

      {error && <p className="rounded-card bg-terracota/10 px-4 py-3 text-sm text-terracota">{error}</p>}

      {rutas && rutas.length === 0 && (
        <EmptyState mensaje="Todavía no hay rutas publicadas." accion="Volvé a intentarlo más tarde" href="/" />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {(rutas ?? []).map((ruta) => (
          <PathCard key={ruta.id} ruta={ruta} />
        ))}
      </div>
    </div>
  );
}
