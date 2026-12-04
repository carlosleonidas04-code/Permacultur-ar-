import { DimensionBadge } from './DimensionBadge';
import type { MetricaImpacto } from '@/lib/api';

/**
 * Métrica con valor, unidad, período y nivel de confianza.
 * Impacto honesto: siempre se declara que es una estimación self_reported.
 */
export function ImpactStat({ metrica }: { metrica: MetricaImpacto }) {
  const valor = Number.isInteger(metrica.total)
    ? metrica.total.toLocaleString('es-AR')
    : metrica.total.toLocaleString('es-AR', { maximumFractionDigits: 1 });

  return (
    <div className="rounded-card border border-carbon/10 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-2xl font-bold text-primario">{valor}</span>
        {metrica.dimensionCode && <DimensionBadge codigo={metrica.dimensionCode} />}
      </div>
      <p className="mt-1 text-sm text-carbon/80">{metrica.metricName}</p>
      <p className="text-xs text-carbon/50">
        {metrica.unit} · {metrica.registros} {metrica.registros === 1 ? 'registro' : 'registros'} ·{' '}
        {metrica.confidenceLevel === 'self_reported' ? 'estimación basada en tus registros' : metrica.confidenceLevel}
      </p>
    </div>
  );
}
