'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ApiError, crearLugar } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { track } from '@/lib/events';

/**
 * Onboarding: escala + territorio + lugar.
 * Regla 7 (privacidad): el lugar se crea privado por defecto y sin
 * coordenadas exactas en v1; el territorio se elige de los seedeados.
 */
const ESCALAS = [
  { placeType: 'home_garden', texto: 'Mi hogar o espacio personal' },
  { placeType: 'neighborhood', texto: 'Mi barrio o comunidad' },
  { placeType: 'school', texto: 'Mi escuela o institución' },
  { placeType: 'farm', texto: 'Mi finca, campo o comunidad rural' },
  { placeType: 'institution', texto: 'Mi organización' }
];

const TERRITORIOS = [
  { slug: 'localidad-gran-san-juan', nombre: 'Gran San Juan' },
  { slug: 'departamento-capital', nombre: 'Departamento Capital' },
  { slug: 'departamento-santa-lucia', nombre: 'Departamento Santa Lucía' },
  { slug: 'provincia-san-juan', nombre: 'Provincia de San Juan (otro)' }
];

const LUGAR_KEY = 'pa_lugar_id';

export default function Empezar() {
  const router = useRouter();
  const { usuario, listo } = useAuth();
  const [escala, setEscala] = useState('home_garden');
  const [nombreLugar, setNombreLugar] = useState('');
  const [territorio, setTerritorio] = useState('localidad-gran-san-juan');
  const [superficie, setSuperficie] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (listo && !usuario) router.replace('/ingresar');
  }, [listo, usuario, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      const areaM2 = superficie ? Number(superficie) : undefined;
      const lugar = await crearLugar({
        name: nombreLugar || 'Mi lugar',
        placeType: escala,
        territorySlug: territorio,
        ...(areaM2 !== undefined && !Number.isNaN(areaM2) ? { areaM2 } : {})
      });
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(LUGAR_KEY, lugar.id);
      }
      track('place_created', { placeType: escala });
      router.push('/diagnostico');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Algo no salió como esperábamos. Probá de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 py-4">
      <header className="space-y-1 text-center">
        <h1 className="text-2xl font-bold text-primario">¿Dónde querés comenzar?</h1>
        <p className="text-sm text-carbon/70">
          Con esto adaptamos diagnóstico, rutas y contenidos a tu zona. Tu lugar es
          privado por defecto.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-5 rounded-card border border-carbon/10 bg-white p-6">
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-carbon">Tu escala</legend>
          {ESCALAS.map((e) => (
            <label
              key={e.placeType}
              className={`flex cursor-pointer items-center gap-3 rounded-boton border px-4 py-3 text-sm ${
                escala === e.placeType
                  ? 'border-primario bg-primario/5 font-semibold text-primario'
                  : 'border-carbon/15 text-carbon/80 hover:border-primario/40'
              }`}
            >
              <input
                type="radio"
                name="escala"
                value={e.placeType}
                checked={escala === e.placeType}
                onChange={() => setEscala(e.placeType)}
              />
              {e.texto}
            </label>
          ))}
        </fieldset>

        <div className="space-y-1">
          <label htmlFor="territorio" className="text-sm font-medium text-carbon">
            Tu zona (piloto San Juan)
          </label>
          <select
            id="territorio"
            value={territorio}
            onChange={(e) => setTerritorio(e.target.value)}
            className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
          >
            {TERRITORIOS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="nombreLugar" className="text-sm font-medium text-carbon">
              Nombre del lugar (opcional)
            </label>
            <input
              id="nombreLugar"
              type="text"
              placeholder="Mi patio"
              value={nombreLugar}
              onChange={(e) => setNombreLugar(e.target.value)}
              className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="superficie" className="text-sm font-medium text-carbon">
              Superficie en m² (opcional)
            </label>
            <input
              id="superficie"
              type="number"
              min={0}
              value={superficie}
              onChange={(e) => setSuperficie(e.target.value)}
              className="w-full rounded-boton border border-carbon/20 px-3 py-3 text-base focus:border-primario focus:outline-none"
            />
          </div>
        </div>

        {error && <p className="rounded-boton bg-terracota/10 px-3 py-2 text-sm text-terracota">{error}</p>}

        <button
          type="submit"
          disabled={cargando}
          className="w-full rounded-boton bg-primario px-6 py-4 text-base font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {cargando ? 'Guardando…' : 'Continuar al diagnóstico'}
        </button>
      </form>
    </div>
  );
}
