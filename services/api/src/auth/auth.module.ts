import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.guard';

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-insecure-secret';

@Module({
  imports: [
    JwtModule.register({
      secret: JWT_SECRET,
      signOptions: { issuer: 'permacultur-ar' }
    })
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtAuthGuard,
    { provide: APP_GUARD, useClass: JwtAuthGuard }
  ],
  exports: [JwtModule]
})
export class AuthModule {}
