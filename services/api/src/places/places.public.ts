import { PlaceRow } from '../db/schema';

export type PlacePublico = {
  id: string;
  name: string;
  placeType: string;
  territorySlug: string;
  areaM2: number | null;
  visibility: string;
  location: { lat: number; lon: number } | null;
  resources: unknown;
  createdAt: Date;
};

/**
 * Serialización pública de un lugar: jamás expone exactLat/exactLon.
 * `location` sólo aparece con la geometría aproximada cuando existe.
 */
export function aPlacePublico(place: PlaceRow): PlacePublico {
  return {
    id: place.id,
    name: place.name,
    placeType: place.placeType,
    territorySlug: place.territorySlug,
    areaM2: place.areaM2 ?? null,
    visibility: place.visibility,
    location:
      place.publicLat != null && place.publicLon != null
        ? { lat: place.publicLat, lon: place.publicLon }
        : null,
    resources: place.resources ?? null,
    createdAt: place.createdAt
  };
}
