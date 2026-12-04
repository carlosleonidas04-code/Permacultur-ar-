import { Controller, Get } from '@nestjs/common';
import { Public } from '../common/public.decorator';

@Controller('health')
export class HealthController {
  @Public()
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'permacultur-ar-api',
      version: '0.2.0',
      timestamp: new Date().toISOString()
    };
  }
}
