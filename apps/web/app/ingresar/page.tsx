'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';

export default function Ingresar() {
  const router = useRouter();
  const { iniciarSesion } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      await iniciarSesion(email, password);
      router.push('/empezar');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Algo no salió como esperábamos. Probá de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm space-y-6 py-6">
      <header className="space-y-1 text-center">
        <h1 className="text-2xl font-bold text-primario">Ingresar</h1>
        <p className="text-sm text-carbon/70">Bienvenida de nuevo. Tu lugar te espera.</p>
      </header>

      <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-carbon/10 bg-white p-6">
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-carbon">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium text-carbon">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
          />
        </div>

        {error && <p className="rounded-boton bg-terracota/10 px-3 py-2 text-sm text-terracota">{error}</p>}

        <button
          type="submit"
          disabled={cargando}
          className="w-full rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {cargando ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>

      <p className="text-center text-sm text-carbon/70">
        ¿Todavía no tenés cuenta?{' '}
        <Link href="/crear-cuenta" className="font-semibold text-primario underline">
          Creá una en un minuto
        </Link>
      </p>
    </div>
  );
}
