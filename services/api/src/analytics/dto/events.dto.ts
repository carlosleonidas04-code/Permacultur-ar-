import { IsIn, IsObject, IsOptional } from 'class-validator';
import { EVENTOS_EMBUDO } from '../eventos';

/**
 * Payload plano y sin PII: el servicio además limita tamaño (≤ 1 KB),
 * cantidad de claves (≤ 10) y tipos (string/number/boolean).
 */
export class CreateEventDto {
  @IsIn(EVENTOS_EMBUDO as unknown as string[])
  event!: string;

  @IsOptional()
  @IsObject()
  payload?: Record<string, unknown>;
}
