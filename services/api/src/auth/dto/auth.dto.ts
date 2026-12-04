import { IsBoolean, IsEmail, IsIn, IsOptional, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email!: string;

  @MinLength(10)
  password!: string;

  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsIn(['es-AR', 'es', 'en'])
  locale?: string;

  @IsBoolean()
  acceptedTerms!: boolean;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @MinLength(1)
  password!: string;
}

export class RefreshDto {
  @MinLength(1)
  refreshToken!: string;
}
