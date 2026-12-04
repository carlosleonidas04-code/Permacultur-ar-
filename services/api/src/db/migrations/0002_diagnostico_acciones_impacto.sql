-- 0002_diagnostico_acciones_impacto.sql — IT0-3 Slice vertical «Agua que vuelve»
-- Espejo canónico de services/api/src/db/schema.ts (Drizzle).
-- Ref: docs/product/diagnostic-engine.md, épica #1

-- ============================================================
-- Diagnósticos
-- ============================================================

CREATE TABLE IF NOT EXISTS diagnostics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  place_id uuid REFERENCES places(id) ON DELETE SET NULL,
  template_id text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  answers jsonb,
  result jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  submitted_at timestamptz
);

CREATE INDEX IF NOT EXISTS diagnostics_user_idx ON diagnostics (user_id);

-- ============================================================
-- Rutas y acciones
-- ============================================================

CREATE TABLE IF NOT EXISTS paths (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  dimension_code text REFERENCES dimensions(code),
  audience text NOT NULL DEFAULT 'home',
  version integer NOT NULL DEFAULT 1,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS path_steps (
  id text PRIMARY KEY,
  path_id text NOT NULL REFERENCES paths(id) ON DELETE CASCADE,
  step_number integer NOT NULL,
  title text NOT NULL,
  description text,
  estimated_minutes integer
);

CREATE TABLE IF NOT EXISTS actions (
  id text PRIMARY KEY,
  title text NOT NULL,
  description text,
  dimension_code text REFERENCES dimensions(code),
  step_id text REFERENCES path_steps(id) ON DELETE SET NULL,
  estimated_minutes integer,
  difficulty text NOT NULL DEFAULT 'facil',
  metric_code text REFERENCES metric_definitions(code),
  default_amount double precision,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS user_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action_id text NOT NULL REFERENCES actions(id),
  path_id text REFERENCES paths(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending',
  evidence jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

CREATE INDEX IF NOT EXISTS user_actions_user_idx ON user_actions (user_id);

-- ============================================================
-- Registros de impacto
-- ============================================================

CREATE TABLE IF NOT EXISTS impact_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_action_id uuid REFERENCES user_actions(id) ON DELETE SET NULL,
  metric_code text NOT NULL REFERENCES metric_definitions(code),
  amount double precision NOT NULL,
  confidence_level text NOT NULL DEFAULT 'self_reported',
  recorded_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS impact_records_user_idx ON impact_records (user_id);
