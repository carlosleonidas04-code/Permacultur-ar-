/** Avance de ruta o de diagnóstico. Reversible y editable por diseño. */
export function ProgressBar({ actual, total }: { actual: number; total: number }) {
  const porcentaje = total > 0 ? Math.round((actual / total) * 100) : 0;
  return (
    <div
      role="progressbar"
      aria-valuenow={actual}
      aria-valuemin={0}
      aria-valuemax={total}
      className="h-2 w-full overflow-hidden rounded-full bg-carbon/10"
    >
      <div
        className="h-full rounded-full bg-brote transition-all"
        style={{ width: `${porcentaje}%` }}
      />
    </div>
  );
}
