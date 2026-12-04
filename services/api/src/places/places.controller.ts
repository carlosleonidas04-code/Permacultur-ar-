import { Body, Controller, Get, HttpCode, Post, Req } from '@nestjs/common';
import { PlacesService } from './places.service';
import { CreatePlaceDto } from './dto/create-place.dto';

@Controller('places')
export class PlacesController {
  constructor(private readonly places: PlacesService) {}

  @Post()
  create(@Req() req: { user: { sub: string } }, @Body() dto: CreatePlaceDto) {
    return this.places.create(req.user.sub, dto);
  }

  @HttpCode(200)
  @Get()
  listMine(@Req() req: { user: { sub: string } }) {
    return this.places.listMine(req.user.sub);
  }
}
