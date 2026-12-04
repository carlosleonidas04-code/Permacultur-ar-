import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core';

/**
 * Modelo de datos core de Permacultur-ar.
 * Ref: docs/architecture/data-model.md
 *
 * Decisión MVP: las coordenadas se almacenan como lat/lon de precisión doble.
 * `exactLat/exactLon` son PRIVADAS (jamás se exponen por la API).
 * `publicLat/publicLon` son la aproximación (~1,1 km) para mapas públicos,
 * sólo cuando visibility ≠ private (regla 7 de privacidad).
 */

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  locale: text('locale').notNull().default('es-AR'),
  role: text('role').notNull().default('user'),
  status: text('status').notNull().default('active'),
  acceptedTerms: boolean('accepted_terms').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const userProfiles = pgTable('user_profiles', {
  userId: uuid('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  experienceLevel: text('experience_level'),
  interests: jsonb('interests'),
  budgetLevel: text('budget_level'),
  privacySettings: jsonb('privacy_settings')
});

export const organizations = pgTable('organizations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  type: text('type').notNull(),
  territorySlug: text('territory_slug'),
  verified: boolean('verified').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const memberships = pgTable(
  'memberships',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'cascade' }),
    role: text('role').notNull().default('member'),
    status: text('status').notNull().default('active'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
  },
  (t) => ({
    uniq: uniqueIndex('memberships_user_org_uniq').on(t.userId, t.organizationId)
  })
);

export const territories = pgTable('territories', {
  slug: text('slug').primaryKey(),
  level: text('level').notNull(), // country | province | department | locality | neighborhood
  name: text('name').notNull(),
  parentSlug: text('parent_slug')
});

export const territoryProfiles = pgTable('territory_profiles', {
  territorySlug: text('territory_slug')
    .primaryKey()
    .references(() => territories.slug, { onDelete: 'cascade' }),
  climate: text('climate'),
  rainfallMmPerYear: integer('rainfall_mm_per_year'),
  summary: text('summary'),
  tags: jsonb('tags').$type<string[]>() // etiquetas del motor: arid, high_solar_radiation, irrigated_valley, urban_heat, mountain
});

export const places = pgTable('places', {
  id: uuid('id').primaryKey().defaultRandom(),
  ownerId: uuid('owner_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  territorySlug: text('territory_slug')
    .notNull()
    .references(() => territories.slug),
  name: text('name').notNull(),
  placeType: text('place_type').notNull(),
  areaM2: doublePrecision('area_m2'),
  visibility: text('visibility').notNull().default('private'), // private | neighborhood | public
  exactLat: doublePrecision('exact_lat'),
  exactLon: doublePrecision('exact_lon'),
  publicLat: doublePrecision('public_lat'),
  publicLon: doublePrecision('public_lon'),
  resources: jsonb('resources'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const dimensions = pgTable('dimensions', {
  code: text('code').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  color: text('color'),
  icon: text('icon'),
  sortOrder: integer('sort_order').notNull().default(0)
});

export const metricDefinitions = pgTable('metric_definitions', {
  code: text('code').primaryKey(),
  name: text('name').notNull(),
  unit: text('unit').notNull(),
  dimensionCode: text('dimension_code').references(() => dimensions.code),
  calculationMethod: text('calculation_method'),
  confidenceLevel: text('confidence_level')
});

export const diagnosticTemplates = pgTable('diagnostic_templates', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  audience: text('audience').notNull(),
  version: integer('version').notNull().default(1),
  questions: jsonb('questions').notNull()
});

export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  tokenHash: text('token_hash').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export type UserRow = typeof users.$inferSelect;
export type PlaceRow = typeof places.$inferSelect;
export type TerritoryRow = typeof territories.$inferSelect;
export type TerritoryProfileRow = typeof territoryProfiles.$inferSelect;
