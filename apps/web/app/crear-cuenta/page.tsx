'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { track } from '@/lib/events';

export default function CrearCuenta() {
  const router = useRouter();
  const { crearCuenta } = useAuth();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terminos, setTerminos] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!terminos) {
      setError('Necesitás aceptar los términos para crear tu cuenta.');
      return;
    }
    setCargando(true);
    try {
      await crearCuenta({ email, password, name: nombre, acceptedTerms: true });
      track('signup_completed');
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
        <h1 className="text-2xl font-bold text-primario">Creá tu cuenta</h1>
        <p className="text-sm text-carbon/70">
          Contanos un poco sobre vos para recomendarte acciones viables.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-carbon/10 bg-white p-6">
        <div className="space-y-1">
          <label htmlFor="nombre" className="text-sm font-medium text-carbon">
            Tu nombre
          </label>
          <input
            id="nombre"
            type="text"
            required
            minLength={2}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
          />
        </div>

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
            Contraseña (mínimo 10 caracteres)
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={10}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
          />
        </div>

        <label className="flex items-start gap-2 text-sm text-carbon/80">
          <input
            type="checkbox"
            checked={terminos}
            onChange={(e) => setTerminos(e.target.checked)}
            className="mt-1"
          />
          Acepto los términos y la política de privacidad: tus datos son tuyos y tu
          ubicación exacta nunca se publica.
        </label>

        {error && <p className="rounded-boton bg-terracota/10 px-3 py-2 text-sm text-terracota">{error}</p>}

        <button
          type="submit"
          disabled={cargando}
          className="w-full rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {cargando ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>

      <p className="text-center text-sm text-carbon/70">
        ¿Ya tenés cuenta?{' '}
        <Link href="/ingresar" className="font-semibold text-primario underline">
          Ingresá
        </Link>
      </p>
    </div>
  );
}
