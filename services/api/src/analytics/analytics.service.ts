import { BadRequestException, Injectable } from '@nestjs/common';
import { and, gte, lt, lte, sql } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import { analyticsEvents } from '../db/schema';
import { CreateEventDto } from './dto/events.dto';
import { EVENTOS_EMBUDO, EventoEmbudo, NOMBRES_EVENTO, esEventoEmbudo } from './eventos';

const PAYLOAD_MAX_CLAVES = 10;
const PAYLOAD_MAX_CARACTERES = 1024; // ≈ 1 KB de payload serializado
const RETENCION_DIAS = 90;
const PURGA_CADA_MS = 24 * 60 * 60 * 1000;

export interface PasoFunnel {
  event: EventoEmbudo;
  nombre: string;
  total: number;
  /** Conversión sobre el paso anterior; null cuando no hay base (null ≠ 0). */
  conversionPasoAnterior: number | null;
}

export interface DiaFunnel {
  date: string;
  eventos: Record<EventoEmbudo, number | null>;
}

export interface Funnel {
  from: string;
  to: string;
  pasos: PasoFunnel[];
  dias: DiaFunnel[];
}

/**
 * Función pura: arma el funnel a partir de conteos (día, evento).
 * Regla del método HITUB: null ≠ 0 — un día sin datos del evento se reporta
 * como null, nunca como 0.
 */
export function construirFunnel(
  conteos: { event: string; date: string; count: number }[],
  from: string,
  to: string
): Funnel {
  const porDiaEvento = new Map<string, number>();
  const totales = new Map<string, number>();
  for (const c of conteos) {
    porDiaEvento.set(`${c.date}|${c.event}`, c.count);
    totales.set(c.event, (totales.get(c.event) ?? 0) + c.count);
  }

  const dias = diasEntre(from, to).map((date) => ({
    date,
    eventos: Object.fromEntries(
      EVENTOS_EMBUDO.map((e) => [e, porDiaEvento.get(`${date}|${e}`) ?? null])
    )
  })) as DiaFunnel[];

  let previo: number | null = null;
  const pasos = EVENTOS_EMBUDO.map((e) => {
    const total = totales.get(e) ?? 0;
    const conversion =
      previo === null || previo === 0 ? null : Math.round((total / previo) * 1000) / 1000;
    previo = total;
    return { event: e, nombre: NOMBRES_EVENTO[e], total, conversionPasoAnterior: conversion };
  });

  return { from, to, pasos, dias };
}

function diasEntre(from: string, to: string): string[] {
  const dias: string[] = [];
  const fin = Date.UTC(
    Number(to.slice(0, 4)),
    Number(to.slice(5, 7)) - 1,
    Number(to.slice(8, 10))
  );
  const inicio = Date.UTC(
    Number(from.slice(0, 4)),
    Number(from.slice(5, 7)) - 1,
    Number(from.slice(8, 10))
  );
  for (let t = inicio; t <= fin; t += 24 * 60 * 60 * 1000) {
    dias.push(new Date(t).toISOString().slice(0, 10));
  }
  return dias;
}

@Injectable()
export class AnalyticsService {
  /** Última purga de retención en este proceso (controlable en tests). */
  static ultimaPurga = 0;

  constructor(private readonly database: DatabaseService) {}

  /**
   * Registra un evento de producto. Anónimo salvo sesión activa.
   * Sin PII: payload plano, ≤ 10 claves, ≤ 1 KB.
   */
  async registrar(userId: string | null, dto: CreateEventDto) {
    if (!esEventoEmbudo(dto.event)) {
      throw new BadRequestException('Evento desconocido.');
    }
    await this.purgarSiCorresponde();
    const payload = normalizarPayload(dto.payload);
    await this.database.db.insert(analyticsEvents).values({
      ...(userId ? { userId } : {}),
      event: dto.event,
      ...(payload ? { payload } : {})
    });
    return { ok: true };
  }

  /** Funnel por evento y día; conversión paso a paso, null ≠ 0. */
  async funnel(desde?: string, hasta?: string): Promise<Funnel> {
    const { from, to } = validarRango(desde, hasta);
    const filas = await this.database.db
      .select({
        event: analyticsEvents.event,
        date: sql<string>`to_char(${analyticsEvents.createdAt}, 'YYYY-MM-DD')`,
        count: sql<number>`count(*)::int`
      })
      .from(analyticsEvents)
      .where(
        and(
          gte(analyticsEvents.createdAt, new Date(`${from}T00:00:00.000Z`)),
          lte(analyticsEvents.createdAt, new Date(`${to}T23:59:59.999Z`))
        )
      )
      .groupBy(analyticsEvents.event, sql`to_char(${analyticsEvents.createdAt}, 'YYYY-MM-DD')`);
    return construirFunnel(
      filas.map((f) => ({ event: f.event, date: f.date, count: Number(f.count) })),
      from,
      to
    );
  }

  /**
   * Retención ratificada: eventos individuales 90 días. Purga liviana en el
   * camino de escritura, a lo sumo una vez por día por proceso.
   */
  private async purgarSiCorresponde(): Promise<void> {
    const ahora = Date.now();
    if (ahora - AnalyticsService.ultimaPurga < PURGA_CADA_MS) return;
    AnalyticsService.ultimaPurga = ahora;
    await this.database.db
      .delete(analyticsEvents)
      .where(lt(analyticsEvents.createdAt, new Date(ahora - RETENCION_DIAS * 24 * 60 * 60 * 1000)));
  }
}

export function normalizarPayload(
  payload?: Record<string, unknown>
): Record<string, string | number | boolean> | null {
  if (!payload) return null;
  const claves = Object.keys(payload);
  if (claves.length > PAYLOAD_MAX_CLAVES) {
    throw new BadRequestException('El payload tiene demasiadas claves.');
  }
  const limpio: Record<string, string | number | boolean> = {};
  for (const clave of claves) {
    const valor = payload[clave];
    if (valor === null || valor === undefined) continue;
    if (typeof valor === 'string' || typeof valor === 'number' || typeof valor === 'boolean') {
      limpio[clave] = valor;
    } else {
      throw new BadRequestException('El payload sólo acepta valores planos y sin PII.');
    }
  }
  const serializado = JSON.stringify(limpio) ?? '';
  if (serializado.length > PAYLOAD_MAX_CARACTERES) {
    throw new BadRequestException('El payload es demasiado grande.');
  }
  return Object.keys(limpio).length > 0 ? limpio : null;
}

export function validarRango(desde?: string, hasta?: string): { from: string; to: string } {
  const FORMATO = /^\d{4}-\d{2}-\d{2}$/;
  const to = hasta && FORMATO.test(hasta) ? hasta : new Date().toISOString().slice(0, 10);
  const from =
    desde && FORMATO.test(desde)
      ? desde
      : new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (from > to) {
    throw new BadRequestException('Rango de fechas inválido.');
  }
  return { from, to };
}
