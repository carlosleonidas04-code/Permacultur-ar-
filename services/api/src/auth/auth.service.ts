import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createHash } from 'crypto';
import * as bcrypt from 'bcryptjs';
import { and, eq, isNull, gt } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import { refreshTokens, users, UserRow } from '../db/schema';
import { LoginDto, RegisterDto } from './dto/auth.dto';

const BCRYPT_ROUNDS = 10;
const ACCESS_TTL = '15m';
const REFRESH_TTL = '7d';

export type Tokens = { accessToken: string; refreshToken: string };

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function aUsuarioPublico(user: UserRow) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    status: user.status,
    locale: user.locale,
    acceptedTerms: user.acceptedTerms
    // passwordHash jamás se expone
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly database: DatabaseService,
    private readonly jwt: JwtService
  ) {}

  async register(dto: RegisterDto) {
    const [existing] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.email, dto.email))
      .limit(1);
    if (existing) {
      throw new UnauthorizedException('El email ya está registrado.');
    }

    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
    const [user] = await this.database.db
      .insert(users)
      .values({
        email: dto.email,
        passwordHash,
        name: dto.name,
        locale: dto.locale ?? 'es-AR',
        acceptedTerms: dto.acceptedTerms
      })
      .returning();

    const tokens = await this.issueTokens(user);
    return { user: aUsuarioPublico(user), ...tokens };
  }

  async login(dto: LoginDto) {
    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.email, dto.email))
      .limit(1);
    if (!user || user.status !== 'active') {
      throw new UnauthorizedException('Credenciales inválidas.');
    }
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }
    const tokens = await this.issueTokens(user);
    return { user: aUsuarioPublico(user), ...tokens };
  }

  /**
   * Refresh rotativo: el refresh token anterior queda revocado en la tabla
   * y se emite uno nuevo. Un refresh reutilizado no vuelve a funcionar.
   */
  async refresh(refreshToken: string) {
    let payload: { sub?: string; type?: string };
    try {
      payload = await this.jwt.verifyAsync(refreshToken);
    } catch {
      throw new UnauthorizedException('Refresh token inválido.');
    }
    if (payload.type !== 'refresh' || !payload.sub) {
      throw new UnauthorizedException('Refresh token inválido.');
    }

    const tokenHash = sha256(refreshToken);
    const [stored] = await this.database.db
      .select()
      .from(refreshTokens)
      .where(
        and(
          eq(refreshTokens.tokenHash, tokenHash),
          isNull(refreshTokens.revokedAt),
          gt(refreshTokens.expiresAt, new Date())
        )
      )
      .limit(1);
    if (!stored) {
      throw new UnauthorizedException('Refresh token revocado o expirado.');
    }

    await this.database.db
      .update(refreshTokens)
      .set({ revokedAt: new Date() })
      .where(eq(refreshTokens.id, stored.id));

    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.id, payload.sub))
      .limit(1);
    if (!user || user.status !== 'active') {
      throw new UnauthorizedException('Cuenta inactiva.');
    }

    const tokens = await this.issueTokens(user);
    return { user: aUsuarioPublico(user), ...tokens };
  }

  async me(userId: string) {
    const [user] = await this.database.db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    if (!user) {
      throw new UnauthorizedException('Cuenta inexistente.');
    }
    return aUsuarioPublico(user);
  }

  private async issueTokens(user: UserRow): Promise<Tokens> {
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, email: user.email, role: user.role, type: 'access' },
      { expiresIn: ACCESS_TTL }
    );
    const refreshToken = await this.jwt.signAsync(
      { sub: user.id, type: 'refresh' },
      { expiresIn: REFRESH_TTL }
    );
    // Se guarda sólo el hash del refresh token (nunca el token en claro).
    await this.database.db.insert(refreshTokens).values({
      userId: user.id,
      tokenHash: sha256(refreshToken),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    return { accessToken, refreshToken };
  }
}
