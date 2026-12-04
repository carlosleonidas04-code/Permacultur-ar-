import { aproximarGeometria } from './geo';
import { aPlacePublico } from '../places/places.public';
import type { PlaceRow } from '../db/schema';

describe('aproximarGeometria (privacidad territorial)', () => {
  it('redondea a 2 decimales (~1,1 km) para el mapa público', () => {
    expect(aproximarGeometria(-31.53752, -68.53639)).toEqual({ lat: -31.54, lon: -68.54 });
  });

  it('conserva el signo para coordenadas negativas', () => {
    expect(aproximarGeometria(-31.5, -68.5)).toEqual({ lat: -31.5, lon: -68.5 });
  });
});

describe('aPlacePublico (privacidad por diseño)', () => {
  const base = {
    id: 'p1',
    ownerId: 'u1',
    territorySlug: 'provincia-san-juan',
    name: 'Mi patio',
    placeType: 'home_garden',
    areaM2: 45,
    visibility: 'private',
    exactLat: -31.53752,
    exactLon: -68.53639,
    publicLat: null,
    publicLon: null,
    resources: { waterAccess: 'municipal' },
    createdAt: new Date('2026-12-04T00:00:00Z')
  } as unknown as PlaceRow;

  it('un lugar privado jamás expone coordenadas, ni exactas ni públicas', () => {
    const pub = aPlacePublico(base);
    expect(pub.location).toBeNull();
    expect(JSON.stringify(pub)).not.toContain('-31.53752');
    expect(JSON.stringify(pub)).not.toContain('-68.53639');
  });

  it('un lugar de barrio expone sólo la geometría aproximada', () => {
    const pub = aPlacePublico({ ...base, visibility: 'neighborhood', publicLat: -31.54, publicLon: -68.54 });
    expect(pub.location).toEqual({ lat: -31.54, lon: -68.54 });
    expect(JSON.stringify(pub)).not.toContain('-31.53752');
  });
});
