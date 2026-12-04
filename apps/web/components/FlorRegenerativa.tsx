import { DIMENSIONES, dimensionColor, nivelDeMadurez } from '@permacultur-ar/shared';

/**
 * Mapa Regenerativo: flor interactiva de 9 pétalos.
 * Ref: docs/product/experience.md — muestra oportunidades y progreso,
 * nunca un puntaje moral. Cada pétalo es una dimensión; su opacidad refleja
 * el puntaje 0-100 y su contorno el nivel de madurez.
 */
export function FlorRegenerativa({
  puntajes,
  destacada
}: {
  puntajes: Record<string, number>;
  destacada?: string | null;
}) {
  const centro = 110;
  const radio = 54;

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        viewBox="0 0 220 220"
        role="img"
        aria-label="Mapa Regenerativo con el puntaje de tus 9 dimensiones"
        className="h-64 w-64"
      >
        {DIMENSIONES.map((d, i) => {
          const puntaje = puntajes[d.code] ?? 50;
          const nivel = nivelDeMadurez(puntaje);
          const angulo = -90 + i * 40;
          const opacidad = 0.25 + (puntaje / 100) * 0.75;
          return (
            <g key={d.code} transform={`rotate(${angulo} ${centro} ${centro})`}>
              <ellipse
                cx={centro}
                cy={centro - radio}
                rx={d.code === destacada ? 19 : 15}
                ry={42}
                fill={dimensionColor(d.code)}
                fillOpacity={opacidad}
                stroke={nivel.color}
                strokeWidth={d.code === destacada ? 3 : 1.5}
              >
                <title>{`${d.name}: ${puntaje}/100 (${nivel.etiqueta})`}</title>
              </ellipse>
            </g>
          );
        })}
        <circle cx={centro} cy={centro} r={26} fill="#1F5C3F" />
        <text
          x={centro}
          y={centro + 1}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-white text-[10px] font-bold"
          style={{ fill: '#F7F4EE' }}
        >
          Tu lugar
        </text>
      </svg>

      <ul className="grid w-full grid-cols-1 gap-1.5 text-sm sm:grid-cols-3">
        {DIMENSIONES.map((d) => {
          const puntaje = puntajes[d.code] ?? 50;
          const nivel = nivelDeMadurez(puntaje);
          return (
            <li key={d.code} className="flex items-center justify-between gap-2 rounded-boton bg-white px-3 py-1.5">
              <span className="flex items-center gap-1.5 text-carbon/80">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: dimensionColor(d.code) }}
                />
                {d.name}
              </span>
              <span className="text-xs font-semibold text-carbon/70">
                {puntaje} · {nivel.etiqueta}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
