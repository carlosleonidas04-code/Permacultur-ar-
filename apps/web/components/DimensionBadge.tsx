import { dimensionColor, dimensionName } from '@permacultur-ar/shared';

/** Etiqueta visual de dimensión con su color semántico. */
export function DimensionBadge({ codigo }: { codigo: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ backgroundColor: `${dimensionColor(codigo)}1A`, color: dimensionColor(codigo) }}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: dimensionColor(codigo) }}
      />
      {dimensionName(codigo)}
    </span>
  );
}
