import { Module } from '@nestjs/common';
import { DatabaseModule } from './db/database.module';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from './health/health.module';
import { PlacesModule } from './places/places.module';

@Module({
  imports: [DatabaseModule, AuthModule, HealthModule, PlacesModule]
})
export class AppModule {}
