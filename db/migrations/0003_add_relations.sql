-- 0003_add_relations.sql
-- Adiciona relações Cliente → Processo → Prazo com validação de escritório (P2.5)

-- Adicionar coluna client_id na tabela processes (FK para clients)
ALTER TABLE processes ADD COLUMN IF NOT EXISTS client_id text;

-- Criar FK para client_id referenciando clients.id
ALTER TABLE processes
  ADD CONSTRAINT IF NOT EXISTS fk_processes_client_id
  FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE;

-- Adicionar coluna office_id na tabela clients (FK para offices, caso não exista)
ALTER TABLE clients ADD COLUMN IF NOT EXISTS office_id text REFERENCES offices(id) ON DELETE CASCADE;

-- Índice para busca eficiente de processos por cliente
CREATE INDEX IF NOT EXISTS idx_processes_client_id ON processes (client_id);

-- Índice para busca eficiente de clientes por escritório
CREATE INDEX IF NOT EXISTS idx_clients_office_id ON clients (office_id);

-- Constraint: cliente e processo devem pertencer ao mesmo escritório
-- Esta é uma restrição de aplicativo; o RLS já isola por office_id

-- Tabela de prazos (deadlines) - vínculo com processo
CREATE TABLE IF NOT EXISTS deadlines (
  id text PRIMARY KEY,
  office_id text NOT NULL REFERENCES offices(id),
  process_id text NOT NULL REFERENCES processes(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN ('Audiência', 'Contestação', 'Manifestação', 'Citação', 'Despacho', 'Outro')),
  date_label text NOT NULL, -- "15/12/2026", "14/01/2027", etc.
  time text, -- "10:00", "16:30", opcional para audiências
  description text,
  fatal boolean NOT NULL DEFAULT false,
  done boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Índices para prazos
CREATE INDEX IF NOT EXISTS idx_deadlines_office_id ON deadlines (office_id);
CREATE INDEX IF NOT EXISTS idx_deadlines_process_id ON deadlines (process_id);
CREATE INDEX IF NOT EXISTS idx_deadlines_date_label ON deadlines (date_label);

-- Política RLS para deadlines (herda isolamento de processos)
ALTER TABLE deadlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE deadlines FORCE ROW LEVEL SECURITY;

-- Política de isolamento para deadlines
DROP POLICY IF EXISTS deadlines_office_isolation_policy ON deadlines;
CREATE POLICY deadlines_office_isolation_policy ON deadlines
  FOR ALL
  USING (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  )
  WITH CHECK (
    current_setting('app.is_global_admin', true) IS DISTINCT FROM 'true'
    AND office_id = NULLIF(current_setting('app.current_office_id', true), '')
  );

-- Seed inicial de prazos para demonstração
INSERT INTO deadlines (id, office_id, process_id, event_type, date_label, time, description, fatal) VALUES
  ('dl-1', 'silva-associados', 'proc-1002345', 'Contestação', '04/12/2026', '10:00', 'Protocolo de manifestação sobre contestação bancária.', true),
  ('dl-3', 'silva-associados', 'proc-1005678', 'Audiência', '04/12/2026', '16:00', 'Audiência de tentativa de conciliação em ambiente simulado.', true),
  ('dl-to-1', 'nucleo-tocantins', 'proc-to-1011', 'Audiência', '08/12/2026', '09:30', 'Oitiva de testemunhas rurais em audiência simulada.', true),
  ('dl-to-2', 'nucleo-tocantins', 'proc-to-1022', 'Manifestação', '10/12/2026', '17:00', 'Acompanhamento de conclusão para sentença.', false)
ON CONFLICT (id) DO NOTHING;