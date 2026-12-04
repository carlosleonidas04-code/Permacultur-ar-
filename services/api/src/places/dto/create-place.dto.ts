import {
  IsIn,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

export class CreatePlaceDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name!: string;

  @IsIn(['home_garden', 'balcony', 'terrace', 'school', 'farm', 'neighborhood', 'institution'])
  placeType!: string;

  @IsString()
  @MinLength(1)
  territorySlug!: string;

  @IsOptional()
  @IsNumber()
  areaM2?: number;

  // Privado por defecto (regla 7). Publicar requiere decisión explícita.
  @IsOptional()
  @IsIn(['private', 'neighborhood', 'public'])
  visibility?: 'private' | 'neighborhood' | 'public';

  @IsOptional()
  @IsNumber()
  exactLat?: number;

  @IsOptional()
  @IsNumber()
  exactLon?: number;

  @IsOptional()
  @IsObject()
  resources?: Record<string, unknown>;
}
