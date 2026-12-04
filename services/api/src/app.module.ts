import { Module } from '@nestjs/common';
import { AnalyticsModule } from './analytics/analytics.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './db/database.module';
import { DiagnosticsModule } from './diagnostics/diagnostics.module';
import { HealthModule } from './health/health.module';
import { ImpactModule } from './impact/impact.module';
import { PlacesModule } from './places/places.module';
import { PracticesModule } from './practices/practices.module';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    HealthModule,
    PlacesModule,
    DiagnosticsModule,
    PracticesModule,
    ImpactModule,
    AnalyticsModule
  ]
})
export class AppModule {}
