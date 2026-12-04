/**
 * DTOs del módulo de prácticas (rutas y acciones) — IT0-3.
 */

import { IsObject, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserActionDto {
  @IsString()
  @MinLength(1)
  actionId!: string;

  // Opcional: permite asociar la acción a una ruta elegida (p. ej. Agua que vuelve).
  @IsOptional()
  @IsString()
  @MinLength(1)
  pathId?: string;
}

export class CompleteUserActionDto {
  // Evidencia self_reported: nota, medición declarada, foto declarada. Sin verificación humana en v1.
  @IsOptional()
  @IsObject()
  evidence?: Record<string, unknown>;
}
