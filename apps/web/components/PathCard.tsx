import Link from 'next/link';
import { DimensionBadge } from './DimensionBadge';
import type { Ruta } from '@/lib/api';

/** Tarjeta de ruta de práctica, con dimensión y cantidad de etapas. */
export function PathCard({ ruta }: { ruta: Ruta }) {
  const etapas = ruta.steps?.length ?? 0;
  const acciones = ruta.steps?.reduce((n, e) => n + (e.actions?.length ?? 0), 0) ?? 0;

  return (
    <Link
      href={`/rutas/${ruta.slug}`}
      className="block rounded-card border border-carbon/10 bg-white p-5 shadow-sm transition hover:border-primario/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold text-carbon">{ruta.title}</h3>
          {ruta.dimensionCode && <DimensionBadge codigo={ruta.dimensionCode} />}
        </div>
      </div>
      {ruta.description && (
        <p className="mt-2 text-sm text-carbon/75">{ruta.description}</p>
      )}
      <p className="mt-3 text-xs font-medium text-carbon/60">
        {etapas} {etapas === 1 ? 'etapa' : 'etapas'} · {acciones} {acciones === 1 ? 'acción' : 'acciones'}
      </p>
    </Link>
  );
}
