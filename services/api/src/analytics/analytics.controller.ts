import { Body, Controller, ForbiddenException, Get, HttpCode, Post, Query, Req } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CreateEventDto } from './dto/events.dto';
import { Public } from '../common/public.decorator';

/**
 * POST /v1/events es @Public (pre-registro; si hay token válido adjunta user_id).
 * GET /v1/analytics/funnel queda tras el guard JWT global y exige rol admin.
 */
@Controller()
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Public()
  @HttpCode(202)
  @Post('events')
  registrar(@Req() req: { user?: { sub: string } }, @Body() dto: CreateEventDto) {
    return this.analytics.registrar(req.user?.sub ?? null, dto);
  }

  @Get('analytics/funnel')
  funnel(
    @Req() req: { user: { sub: string; role: string } },
    @Query('from') from?: string,
    @Query('to') to?: string
  ) {
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('Sólo administración.');
    }
    return this.analytics.funnel(from, to);
  }
}
