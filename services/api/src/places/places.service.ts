import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DatabaseService } from '../db/database.service';
import { places, territoryProfiles, territories, PlaceRow } from '../db/schema';
import { aproximarGeometria } from '../common/geo';
import { aPlacePublico, PlacePublico } from './places.public';
import { CreatePlaceDto } from './dto/create-place.dto';

@Injectable()
export class PlacesService {
  constructor(private readonly database: DatabaseService) {}

  async create(userId: string, dto: CreatePlaceDto): Promise<PlacePublico> {
    await this.assertTerritoryExists(dto.territorySlug);

    const visibility = dto.visibility ?? 'private'; // regla 7: privado por defecto
    const hasExact = dto.exactLat != null && dto.exactLon != null;
    // La geometría pública sólo existe si el lugar no es privado y hay coordenadas.
    const publicGeo =
      visibility !== 'private' && hasExact
        ? aproximarGeometria(dto.exactLat!, dto.exactLon!)
        : null;

    const [row] = await this.database.db
      .insert(places)
      .values({
        ownerId: userId,
        territorySlug: dto.territorySlug,
        name: dto.name,
        placeType: dto.placeType,
        areaM2: dto.areaM2 ?? null,
        visibility,
        exactLat: dto.exactLat ?? null,
        exactLon: dto.exactLon ?? null,
        publicLat: publicGeo?.lat ?? null,
        publicLon: publicGeo?.lon ?? null,
        resources: dto.resources ?? null
      })
      .returning();

    return aPlacePublico(row);
  }

  async listMine(userId: string): Promise<PlacePublico[]> {
    const rows = await this.database.db
      .select()
      .from(places)
      .where(eq(places.ownerId, userId));
    return rows.map(aPlacePublico);
  }

  async getMine(userId: string, placeId: string): Promise<PlaceRow> {
    const [row] = await this.database.db
      .select()
      .from(places)
      .where(eq(places.id, placeId))
      .limit(1);
    if (!row) {
      throw new NotFoundException('Lugar inexistente.');
    }
    if (row.ownerId !== userId) {
      throw new ForbiddenException('El lugar pertenece a otra cuenta.');
    }
    return row; // uso interno autenticado; la API pública pasa por aPlacePublico
  }

  private async assertTerritoryExists(slug: string): Promise<void> {
    const [territory] = await this.database.db
      .select()
      .from(territories)
      .where(eq(territories.slug, slug))
      .limit(1);
    if (!territory) {
      throw new NotFoundException('Territorio inexistente.');
    }
    void territoryProfiles;
  }
}
