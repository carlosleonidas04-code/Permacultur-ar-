-- 0001_core_schema.sql — Esquema core de Permacultur-ar (PostgreSQL 16 + PostGIS)
-- Espejo canónico de services/api/src/db/schema.ts (Drizzle).
-- Ref: docs/architecture/data-model.md

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================
-- Identidad
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  name text NOT NULL,
  locale text NOT NULL DEFAULT 'es-AR',
  role text NOT NULL DEFAULT 'user',
  status text NOT NULL DEFAULT 'active',
  accepted_terms boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  experience_level text,
  interests jsonb,
  budget_level text,
  privacy_settings jsonb
);

CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  territory_slug text,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'member',
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS memberships_user_org_uniq ON memberships (user_id, organization_id);

-- ============================================================
-- Territorio
-- ============================================================

CREATE TABLE IF NOT EXISTS territories (
  slug text PRIMARY KEY,
  level text NOT NULL, -- country | province | department | locality | neighborhood
  name text NOT NULL,
  parent_slug text
);

CREATE TABLE IF NOT EXISTS territory_profiles (
  territory_slug text PRIMARY KEY REFERENCES territories(slug) ON DELETE CASCADE,
  climate text,
  rainfall_mm_per_year integer,
  summary text,
  tags jsonb
);

-- ============================================================
-- Lugares (privacidad diferenciada: regla 7)
-- ============================================================

CREATE TABLE IF NOT EXISTS places (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  territory_slug text NOT NULL REFERENCES territories(slug),
  name text NOT NULL,
  place_type text NOT NULL,
  area_m2 double precision,
  visibility text NOT NULL DEFAULT 'private', -- private | neighborhood | public
  exact_lat double precision,                 -- PRIVADA: jamás se expone por API
  exact_lon double precision,                 -- PRIVADA: jamás se expone por API
  public_lat double precision,                -- aproximada (~1,1 km), sólo si visibility ≠ private
  public_lon double precision,
  resources jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS places_territory_idx ON places (territory_slug);
CREATE INDEX IF NOT EXISTS places_owner_idx ON places (owner_id);

-- ============================================================
-- Diagnóstico (catálogos)
-- ============================================================

CREATE TABLE IF NOT EXISTS dimensions (
  code text PRIMARY KEY,
  name text NOT NULL,
  description text,
  color text,
  icon text,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_definitions (
  code text PRIMARY KEY,
  name text NOT NULL,
  unit text NOT NULL,
  dimension_code text REFERENCES dimensions(code),
  calculation_method text,
  confidence_level text
);

CREATE TABLE IF NOT EXISTS diagnostic_templates (
  id text PRIMARY KEY,
  name text NOT NULL,
  audience text NOT NULL,
  version integer NOT NULL DEFAULT 1,
  questions jsonb NOT NULL
);

-- ============================================================
-- Auth: refresh tokens rotativos (sólo hash, jamás el token en claro)
-- ============================================================

CREATE TABLE IF NOT EXISTS refresh_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS refresh_tokens_user_idx ON refresh_tokens (user_id);
