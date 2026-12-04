'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  ApiError,
  crearDiagnostico,
  enviarDiagnostico,
  listarPlantillas,
  type PlantillaDiagnostico
} from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { track } from '@/lib/events';
import { ProgressBar } from '@/components/ProgressBar';

/**
 * Wizard de diagnóstico: una pregunta por pantalla, progreso visible,
 * opciones visuales y opción "No sé" (se guarda sin disparar reglas).
 * Borrador autoguardado en el dispositivo; guardado automático en API
 * queda para el backlog (#12).
 */

const RESPUESTAS_KEY = 'pa_diagnostico_borrador';
const LUGAR_KEY = 'pa_lugar_id';
const RESULTADO_KEY = 'pa_resultado_diagnostico';

const ETIQUETAS_OPCION: Record<string, string> = {
  red_municipal: 'Red municipal',
  pozo: 'Pozo',
  canal_riego: 'Canal de riego',
  otra: 'Otra',
  manguera_manual: 'Manguera manual',
  aspersion: 'Aspersión',
  goteo: 'Goteo',
  inundacion: 'Inundación',
  no_riego: 'No riego',
  patio: 'Patio',
  balcon: 'Balcón',
  terraza: 'Terraza',
  terreno: 'Terreno',
  ninguno: 'Ninguno',
  menos_20: 'Menos de 20 m²',
  '20_50': 'Entre 20 y 50 m²',
  '50_200': 'Entre 50 y 200 m²',
  mas_200: 'Más de 200 m²',
  menos_3: 'Menos de 3 horas',
  '3_6': 'Entre 3 y 6 horas',
  mas_6: 'Más de 6 horas',
  desconocido: 'No lo sé',
  degradado: 'Degradado',
  regular: 'Regular',
  fertile: 'Fértil',
  si: 'Sí',
  no: 'No',
  a_veces: 'A veces',
  huerta: 'Huerta',
  plantas: 'Plantas',
  arboles: 'Árboles',
  nada: 'Nada todavía',
  gas: 'Gas',
  electrico: 'Eléctrico',
  acondicionado: 'Aire acondicionado',
  pasivo: 'Confort pasivo (sombra, ventilación)',
  frecuente: 'Frecuentemente',
  nunca: 'Nunca',
  agua: 'Agua',
  alimentos: 'Alimentos',
  energia: 'Energía',
  residuos: 'Residuos',
  comunidad: 'Comunidad',
  biodiversidad: 'Biodiversidad'
};

function etiquetaOpcion(opcion: string): string {
  return ETIQUETAS_OPCION[opcion] ?? opcion.charAt(0).toUpperCase() + opcion.slice(1).replace(/_/g, ' ');
}

export default function Diagnostico() {
  const router = useRouter();
  const { usuario, listo } = useAuth();
  const [plantilla, setPlantilla] = useState<PlantillaDiagnostico | null>(null);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [actual, setActual] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (listo && !usuario) router.replace('/ingresar');
  }, [listo, usuario, router]);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const plantillas = await listarPlantillas();
        if (!activo) return;
        const hogar = plantillas.find((p) => p.id === 'tpl_home_san_juan_v1') ?? plantillas[0] ?? null;
        setPlantilla(hogar);
        const borrador = typeof window !== 'undefined' ? window.localStorage.getItem(RESPUESTAS_KEY) : null;
        if (borrador && borrador.trim().startsWith('{')) {
          setRespuestas(JSON.parse(borrador) as Record<string, string>);
        }
      } catch {
        if (activo) setError('No pudimos cargar el diagnóstico. Verificá tu conexión y probá de nuevo.');
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, []);

  const preguntas = plantilla?.questions ?? [];
  const pregunta = preguntas[actual];
  const total = preguntas.length;

  const responder = useCallback(
    (valor: string) => {
      if (!pregunta) return;
      const nuevas = { ...respuestas, [pregunta.key]: valor };
      setRespuestas(nuevas);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(RESPUESTAS_KEY, JSON.stringify(nuevas));
      }
      if (actual + 1 < total) {
        setActual(actual + 1);
      }
    },
    [respuestas, pregunta, actual, total]
  );

  async function finalizar() {
    if (!plantilla) return;
    setEnviando(true);
    setError(null);
    try {
      const placeId = typeof window !== 'undefined' ? window.localStorage.getItem(LUGAR_KEY) ?? undefined : undefined;
      const { id } = await crearDiagnostico({
        templateId: plantilla.id,
        ...(placeId ? { placeId } : {})
      });
      const enviado = await enviarDiagnostico(id, respuestas);
      if (enviado.result && typeof window !== 'undefined') {
        window.localStorage.setItem(RESULTADO_KEY, JSON.stringify(enviado.result));
        window.localStorage.removeItem(RESPUESTAS_KEY);
      }
      track('diagnostic_completed', { templateId: plantilla.id });
      router.push(`/mi-mapa?id=${id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Algo no salió como esperábamos. Probá de nuevo.');
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) {
    return <p className="py-10 text-center text-sm text-carbon/60">Cargando diagnóstico…</p>;
  }

  if (!plantilla || !pregunta) {
    return (
      <div className="py-10 text-center">
        <p className="text-carbon/80">{error ?? 'Todavía no hay diagnósticos disponibles.'}</p>
      </div>
    );
  }

  const respondidas = preguntas.filter((p) => respuestas[p.key]).length;
  const ultima = actual === total - 1;

  return (
    <div className="mx-auto max-w-xl space-y-5 py-4">
      <header className="space-y-2">
        <div className="flex items-center justify-between text-sm text-carbon/70">
          <span className="font-semibold text-primario">Diagnóstico regenerativo</span>
          <span>
            {actual + 1} / {total}
          </span>
        </div>
        <ProgressBar actual={respondidas} total={total} />
      </header>

      <div className="space-y-4 rounded-card border border-carbon/10 bg-white p-6">
        <h2 className="text-xl font-semibold text-carbon">{pregunta.label}</h2>

        <div className="space-y-2">
          {pregunta.options.map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => responder(opcion)}
              className={`w-full rounded-boton border px-4 py-3 text-left text-base transition ${
                respuestas[pregunta.key] === opcion
                  ? 'border-primario bg-primario/5 font-semibold text-primario'
                  : 'border-carbon/15 text-carbon/85 hover:border-primario/40'
              }`}
            >
              {etiquetaOpcion(opcion)}
            </button>
          ))}
          {/* "No sé": el wireframe lo pide; no dispara reglas del motor. */}
          <button
            type="button"
            onClick={() => responder('no_se')}
            className="w-full rounded-boton border border-dashed border-carbon/25 px-4 py-3 text-left text-sm text-carbon/60 hover:border-primario/40"
          >
            No sé / después
          </button>
        </div>

        {error && <p className="rounded-boton bg-terracota/10 px-3 py-2 text-sm text-terracota">{error}</p>}

        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setActual(Math.max(0, actual - 1))}
            disabled={actual === 0}
            className="rounded-boton border border-carbon/20 px-5 py-3 text-sm font-semibold text-carbon/80 hover:bg-carbon/5 disabled:opacity-40"
          >
            Anterior
          </button>

          {ultima ? (
            <button
              type="button"
              onClick={finalizar}
              disabled={enviando || respondidas < total}
              className="rounded-boton bg-primario px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              {enviando ? 'Calculando tu mapa…' : 'Ver mi Mapa Regenerativo'}
            </button>
          ) : (
            <p className="text-xs text-carbon/50">Podés completar el resto más tarde.</p>
          )}
        </div>
      </div>
    </div>
  );
}
