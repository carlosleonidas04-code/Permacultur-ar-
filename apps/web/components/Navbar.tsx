'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const LINKS = [
  { href: '/', texto: 'Inicio' },
  { href: '/rutas', texto: 'Rutas' },
  { href: '/mi-mapa', texto: 'Mi mapa' },
  { href: '/impacto', texto: 'Impacto' }
];

export function Navbar() {
  const pathname = usePathname();
  const { usuario, listo, cerrarSesion } = useAuth();

  return (
    <header className="sticky top-0 z-10 border-b border-carbon/10 bg-arena/95 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-base font-bold text-primario">
          Permacultur-ar
        </Link>

        <ul className="flex items-center gap-1 text-sm">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-boton px-3 py-2 ${
                  pathname === link.href
                    ? 'bg-primario text-white'
                    : 'text-carbon/80 hover:bg-primario/5'
                }`}
              >
                {link.texto}
              </Link>
            </li>
          ))}
        </ul>

        {listo && usuario ? (
          <button
            onClick={cerrarSesion}
            className="rounded-boton border border-carbon/20 px-3 py-2 text-sm text-carbon/80 hover:bg-carbon/5"
          >
            Salir
          </button>
        ) : listo ? (
          <Link
            href="/ingresar"
            className="rounded-boton bg-primario px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            Ingresar
          </Link>
        ) : (
          <span className="px-3 py-2 text-sm text-carbon/40">·</span>
        )}
      </nav>
    </header>
  );
}
