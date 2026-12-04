import Link from 'next/link';
import { DimensionBadge } from './DimensionBadge';
import type { Accion } from '@/lib/api';

const DIFICULTAD: Record<string, string> = {
  facil: 'Fácil',
  medio: 'Media',
  avanzado: 'Avanzada'
};

/** Acción concreta: tiempo, dificultad y dimensión. Primera acción < 30 min. */
export function ActionCard({ accion }: { accion: Accion }) {
  return (
    <Link
      href={`/acciones/${accion.id}`}
      className="block rounded-card border border-carbon/10 bg-white p-4 shadow-sm transition hover:border-primario/40"
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-semibold text-carbon">{accion.title}</h4>
        {accion.dimensionCode && <DimensionBadge codigo={accion.dimensionCode} />}
      </div>
      {accion.description && (
        <p className="mt-1.5 line-clamp-2 text-sm text-carbon/70">{accion.description}</p>
      )}
      <p className="mt-2 text-xs text-carbon/60">
        {accion.estimatedMinutes ? `${accion.estimatedMinutes} min` : 'Tiempo libre'}
        {accion.difficulty ? ` · ${DIFICULTAD[accion.difficulty] ?? accion.difficulty}` : ''}
      </p>
    </Link>
  );
}
