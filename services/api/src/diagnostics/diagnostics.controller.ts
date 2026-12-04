import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { Public } from '../common/public.decorator';
import { DiagnosticsService } from './diagnostics.service';
import { CreateDiagnosticDto, SubmitDiagnosticDto } from './dto/diagnostics.dto';

@Controller('diagnostics')
export class DiagnosticsController {
  constructor(private readonly diagnostics: DiagnosticsService) {}

  /** Catálogo público de plantillas de diagnóstico. */
  @Public()
  @Get('templates')
  listTemplates() {
    return this.diagnostics.listTemplates();
  }

  @Post()
  create(@Req() req: { user: { sub: string } }, @Body() dto: CreateDiagnosticDto) {
    return this.diagnostics.create(req.user.sub, dto);
  }

  @Post(':id/submit')
  submit(
    @Req() req: { user: { sub: string } },
    @Param('id') id: string,
    @Body() dto: SubmitDiagnosticDto
  ) {
    return this.diagnostics.submit(req.user.sub, id, dto);
  }

  @Get(':id/result')
  result(@Req() req: { user: { sub: string } }, @Param('id') id: string) {
    return this.diagnostics.result(req.user.sub, id);
  }
}
