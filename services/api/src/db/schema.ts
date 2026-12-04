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

// ============================================================
// IT0-3 — Slice vertical «Agua que vuelve»
// Ref: docs/product/diagnostic-engine.md, épica #1
// ============================================================

export const diagnostics = pgTable('diagnostics', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  placeId: uuid('place_id').references(() => places.id, { onDelete: 'set null' }),
  templateId: text('template_id').notNull(),
  status: text('status').notNull().default('draft'), // draft | submitted
  answers: jsonb('answers').$type<Record<string, string>>(),
  // Snapshot del resultado al momento de submit: puntajes, fortalezas,
  // riesgos, oportunidades y rutas recomendadas con razones visibles.
  result: jsonb('result'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  submittedAt: timestamp('submitted_at', { withTimezone: true })
});

export const paths = pgTable('paths', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  dimensionCode: text('dimension_code').references(() => dimensions.code),
  audience: text('audience').notNull().default('home'),
  version: integer('version').notNull().default(1),
  active: boolean('active').notNull().default(true)
});

export const pathSteps = pgTable('path_steps', {
  id: text('id').primaryKey(),
  pathId: text('path_id')
    .notNull()
    .references(() => paths.id, { onDelete: 'cascade' }),
  stepNumber: integer('step_number').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  estimatedMinutes: integer('estimated_minutes')
});

export const actions = pgTable('actions', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  dimensionCode: text('dimension_code').references(() => dimensions.code),
  stepId: text('step_id').references(() => pathSteps.id, { onDelete: 'set null' }),
  estimatedMinutes: integer('estimated_minutes'),
  difficulty: text('difficulty').notNull().default('facil'), // facil | medio | avanzado
  metricCode: text('metric_code').references(() => metricDefinitions.code),
  defaultAmount: doublePrecision('default_amount'),
  active: boolean('active').notNull().default(true)
});

export const userActions = pgTable('user_actions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  actionId: text('action_id')
    .notNull()
    .references(() => actions.id),
  pathId: text('path_id').references(() => paths.id, { onDelete: 'set null' }),
  status: text('status').notNull().default('pending'), // pending | completed
  evidence: jsonb('evidence'), // notas, foto declarada, medición del usuario (self_reported)
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  completedAt: timestamp('completed_at', { withTimezone: true })
});

export const impactRecords = pgTable('impact_records', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  userActionId: uuid('user_action_id').references(() => userActions.id, {
    onDelete: 'set null'
  }),
  metricCode: text('metric_code')
    .notNull()
    .references(() => metricDefinitions.code),
  amount: doublePrecision('amount').notNull(),
  confidenceLevel: text('confidence_level').notNull().default('self_reported'),
  recordedAt: timestamp('recorded_at', { withTimezone: true }).notNull().defaultNow()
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

// ============================================================
// IT0-7 — Analytics mínimo del embudo (issue #18)
// Eventos anónimos o ligados a sesión; sin PII; retención 90 días.
// ============================================================

export const analyticsEvents = pgTable('analytics_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  event: text('event').notNull(),
  payload: jsonb('payload'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export type UserRow = typeof users.$inferSelect;
export type PlaceRow = typeof places.$inferSelect;
export type TerritoryRow = typeof territories.$inferSelect;
export type TerritoryProfileRow = typeof territoryProfiles.$inferSelect;
export type DiagnosticRow = typeof diagnostics.$inferSelect;
export type PathRow = typeof paths.$inferSelect;
export type PathStepRow = typeof pathSteps.$inferSelect;
export type ActionRow = typeof actions.$inferSelect;
export type UserActionRow = typeof userActions.$inferSelect;
export type ImpactRecordRow = typeof impactRecords.$inferSelect;
export type RefreshTokenRow = typeof refreshTokens.$inferSelect;
export type AnalyticsEventRow = typeof analyticsEvents.$inferSelect;
