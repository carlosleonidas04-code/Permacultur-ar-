/**
 * DTOs del módulo de diagnósticos — IT0-3.
 * Ref: docs/product/diagnostic-engine.md
 */

import {
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  MinLength
} from 'class-validator';

export class CreateDiagnosticDto {
  @IsString()
  @MinLength(1)
  templateId!: string;

  @IsOptional()
  @IsUUID()
  placeId?: string;
}

export class SubmitDiagnosticDto {
  // Respuestas por clave de pregunta, p. ej. { irrigation_method: 'goteo' }
  @IsObject()
  answers!: Record<string, string>;
}
