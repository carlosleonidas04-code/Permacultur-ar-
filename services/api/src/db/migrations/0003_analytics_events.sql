-- ============================================================
-- IT0-7 — Analytics mínimo del embudo de métricas de producto
-- Ref: issue #18, docs/architecture/data-model.md
-- Espejo SQL canónico de analyticsEvents en src/db/schema.ts.
-- Consentimiento: evento anónimo sin banner, sin PII (ratificado DH).
-- Retención: eventos individuales 90 días (purga en el servicio).
-- ============================================================

CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  event text NOT NULL,
  payload jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS analytics_events_event_created_idx
  ON analytics_events (event, created_at);

CREATE INDEX IF NOT EXISTS analytics_events_user_idx
  ON analytics_events (user_id);
