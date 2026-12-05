-- 0002_rls_policies.sql
-- Role não-superuser jurisflow_app e políticas de isolamento multi-tenant (P2).

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'jurisflow_app') THEN
    CREATE ROLE jurisflow_app NOLOGIN NOINHERIT NOBYPASSRLS;
  END IF;
END
$$;

GRANT jurisflow_app TO CURRENT_USER;
GRANT USAGE ON SCHEMA public TO jurisflow_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO jurisflow_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO jurisflow_app;

ALTER TABLE office_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE office_memberships FORCE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients FORCE ROW LEVEL SECURITY;
ALTER TABLE processes ENABLE ROW LEVEL SECURITY;
ALTER TABLE processes FORCE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads FORCE ROW LEVEL SECURITY;
ALTER TABLE agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE agreements FORCE ROW LEVEL SECURITY;
ALTER TABLE contract_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_analyses FORCE ROW LEVEL SECURITY;
ALTER TABLE prev_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE prev_analyses FORCE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS office_memberships_select_policy ON office_memberships;
CREATE POLICY office_memberships_select_policy ON office_memberships
  FOR SELECT
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND user_id = NULLIF(current_setting('app.current_user_id', true), '')
    AND revoked = false
  );

DROP POLICY IF EXISTS clients_office_isolation_policy ON clients;
CREATE POLICY clients_office_isolation_policy ON clients
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS processes_office_isolation_policy ON processes;
CREATE POLICY processes_office_isolation_policy ON processes
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS leads_office_isolation_policy ON leads;
CREATE POLICY leads_office_isolation_policy ON leads
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS agreements_office_isolation_policy ON agreements;
CREATE POLICY agreements_office_isolation_policy ON agreements
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS contract_analyses_office_isolation_policy ON contract_analyses;
CREATE POLICY contract_analyses_office_isolation_policy ON contract_analyses
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS prev_analyses_office_isolation_policy ON prev_analyses;
CREATE POLICY prev_analyses_office_isolation_policy ON prev_analyses
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS audit_logs_insert_policy ON audit_logs;
CREATE POLICY audit_logs_insert_policy ON audit_logs
  FOR INSERT
  WITH CHECK (
    session_office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

DROP POLICY IF EXISTS audit_logs_select_policy ON audit_logs;
CREATE POLICY audit_logs_select_policy ON audit_logs
  FOR SELECT
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND session_office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );
