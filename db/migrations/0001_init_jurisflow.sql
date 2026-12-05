-- 0001_init_jurisflow.sql
-- Schema inicial multi-tenant do JurisFlow para Neon Postgres.

CREATE TABLE IF NOT EXISTS offices (
  id text PRIMARY KEY,
  name text NOT NULL,
  city text NOT NULL,
  oab_section text NOT NULL,
  primary_area text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS office_memberships (
  id text PRIMARY KEY,
  user_id text NOT NULL,
  user_email text NOT NULL,
  office_id text NOT NULL REFERENCES offices(id),
  role text NOT NULL CHECK (role IN ('Administrador', 'Advogado', 'Estagiário')),
  revoked boolean NOT NULL DEFAULT false,
  is_global_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, office_id)
);

CREATE INDEX IF NOT EXISTS idx_office_memberships_office_id
  ON office_memberships (office_id);

CREATE INDEX IF NOT EXISTS idx_office_memberships_user_office
  ON office_memberships (user_id, office_id);

CREATE TABLE IF NOT EXISTS clients (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_clients_office_id
  ON clients (office_id);

CREATE TABLE IF NOT EXISTS processes (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_processes_office_id
  ON processes (office_id);

CREATE TABLE IF NOT EXISTS leads (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_office_id
  ON leads (office_id);

CREATE TABLE IF NOT EXISTS agreements (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_agreements_office_id
  ON agreements (office_id);

CREATE TABLE IF NOT EXISTS contract_analyses (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contract_analyses_office_id
  ON contract_analyses (office_id);

CREATE TABLE IF NOT EXISTS prev_analyses (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_prev_analyses_office_id
  ON prev_analyses (office_id);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  action text NOT NULL,
  allowed boolean NOT NULL,
  reason text,
  user_id text,
  session_office_id text,
  resource_office_id text,
  resource_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_session_office_id
  ON audit_logs (session_office_id);

CREATE INDEX IF NOT EXISTS idx_audit_logs_resource_office_id
  ON audit_logs (resource_office_id);

CREATE INDEX IF NOT EXISTS idx_audit_logs_user_session_office
  ON audit_logs (user_id, session_office_id);
