'use client';

import { useEffect } from 'react';
import { track, type EventoProducto } from '@/lib/events';

/** Componente invisible: registra un evento cuando la pantalla aparece. */
export function TrackView({
  event,
  payload,
  once = false,
  claveOnce
}: {
  event: EventoProducto;
  payload?: Record<string, string | number | boolean>;
  once?: boolean;
  claveOnce?: string;
}) {
  useEffect(() => {
    track(event, payload, { once, claveOnce });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
