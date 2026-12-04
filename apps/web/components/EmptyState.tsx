import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Estado sin datos con invitación a la primera acción.
 * Microcopy sin culpa, del sistema de diseño.
 */
export function EmptyState({
  mensaje,
  accion,
  href
}: {
  mensaje: string;
  accion: string;
  href: string;
}) {
  return (
    <div className="rounded-card border border-dashed border-primario/30 bg-white p-8 text-center">
      <p className="text-carbon/80">{mensaje}</p>
      <Link
        href={href}
        className="mt-4 inline-block rounded-boton bg-primario px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
      >
        {accion}
      </Link>
    </div>
  );
}

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-carbon">{titulo}</h2>
      {children}
    </section>
  );
}
