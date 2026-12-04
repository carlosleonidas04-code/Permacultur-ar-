import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { Public } from '../common/public.decorator';
import { PracticesService } from './practices.service';
import { CompleteUserActionDto, CreateUserActionDto } from './dto/practices.dto';

@Controller()
export class PracticesController {
  constructor(private readonly practices: PracticesService) {}

  /** Rutas activas con etapas y acciones (catálogo público). */
  @Public()
  @Get('paths')
  listPaths() {
    return this.practices.listPaths();
  }

  /** Catálogo público de acciones. */
  @Public()
  @Get('actions')
  listActions() {
    return this.practices.listActions();
  }

  @Post('user-actions')
  createUserAction(
    @Req() req: { user: { sub: string } },
    @Body() dto: CreateUserActionDto
  ) {
    return this.practices.createUserAction(req.user.sub, dto);
  }

  @Post('user-actions/:id/complete')
  completeUserAction(
    @Req() req: { user: { sub: string } },
    @Param('id') id: string,
    @Body() dto: CompleteUserActionDto
  ) {
    return this.practices.completeUserAction(req.user.sub, id, dto);
  }
}
