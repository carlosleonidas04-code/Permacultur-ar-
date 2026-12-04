import { Controller, Get, Param, Req } from '@nestjs/common';
import { ImpactService } from './impact.service';

@Controller('impact')
export class ImpactController {
  constructor(private readonly impact: ImpactService) {}

  @Get('user/:userId/summary')
  summary(@Req() req: { user: { sub: string } }, @Param('userId') userId: string) {
    return this.impact.summary(req.user.sub, userId);
  }
}
