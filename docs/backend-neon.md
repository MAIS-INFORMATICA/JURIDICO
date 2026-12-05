# Backend Neon Postgres e RLS Multi-Tenant (JurisFlow)

Este documento descreve o provisionamento do schema SQL, das políticas de Row-Level Security (RLS) da etapa **P2** e do seed demonstrativo no **Neon Postgres** para o portal **JurisFlow**.

## 1. Projeto, Branch e Autenticação (Neon)

- **Projeto Neon:** `JURISFLOW` (`cold-grass-29154939`)
- **Branch de desenvolvimento:** `dev` (`br-cold-paper-b6047zly`)
- **Provedor de autenticação:** Neon Auth (`better_auth`), utilizando `neon_auth` na branch `dev`
- **Usuários sintéticos de QA já provisionados em `neon_auth`:**
  - `2d62c119-ef2f-4eec-adc0-5c1fe9e6f5d5` (`admin@silva-demo.local`) → escritório `silva-associados` (`Administrador`)
  - `1f8d7025-a661-40da-bc44-311fe998da46` (`admin@tocantins-demo.local`) → escritório `nucleo-tocantins` (`Administrador`)

> As migrations e seeds do Neon ficam exclusivamente em `db/`. Os diretórios `supabase/` e `drizzle/` não são utilizados nem alterados neste projeto.

## 2. Migrations e Seed (`db/`)

Execute os arquivos nesta ordem na branch `dev` (todos são idempotentes):

1. [`0001_init_jurisflow.sql`](file:///db/migrations/0001_init_jurisflow.sql): cria as tabelas `offices`, `office_memberships`, as 6 tabelas de domínio (`clients`, `processes`, `leads`, `agreements`, `contract_analyses`, `prev_analyses` com `payload jsonb`) e `audit_logs`, além dos índices por `office_id` e `(user_id, office_id)`.
2. [`0002_rls_policies.sql`](file:///db/migrations/0002_rls_policies.sql): cria a role não-superuser `jurisflow_app` (`NOLOGIN NOINHERIT NOBYPASSRLS`), concede permissões mínimas e ativa `ENABLE` + `FORCE ROW LEVEL SECURITY` com políticas de isolamento.
3. [`0001_demo_offices.sql`](file:///db/seeds/0001_demo_offices.sql): popula os 2 escritórios fictícios (`silva-associados` e `nucleo-tocantins`), os 2 vínculos em `office_memberships` e 2 registros JSONB fiéis aos contratos TypeScript de `src/features/*/types.ts` por escritório em cada tabela de domínio.

## 3. Modelo de Isolamento Multi-Tenant (RLS P2)

- **Role de aplicação:** `jurisflow_app` possui `NOLOGIN NOINHERIT NOBYPASSRLS` e recebe `GRANT jurisflow_app TO CURRENT_USER` para permitir `SET LOCAL ROLE jurisflow_app` dentro de transações abertas pelo usuário proprietário do banco.
- **Força de RLS:** `FORCE ROW LEVEL SECURITY` está ativo em `office_memberships`, `clients`, `processes`, `leads`, `agreements`, `contract_analyses`, `prev_analyses` e `audit_logs`.
- **Contexto por transação:** o servidor executa em transação:
  - `SET LOCAL ROLE jurisflow_app;`
  - `SELECT set_config('app.current_office_id', $1, true);`
  - `SELECT set_config('app.current_user_id', $2, true);`
  - `SELECT set_config('app.is_global_admin', $3, true);`
- **Regras aplicadas:**
  - **Tabelas de domínio (6):** `USING` e `WITH CHECK` exigem `app.is_global_admin IS DISTINCT FROM 'true'` e `office_id = NULLIF(current_setting('app.current_office_id', true), '')`, bloqueando leitura, alteração e inserção cross-office ou com `officeId` forjado.
  - **`office_memberships`:** `SELECT` restrito ao `app.current_user_id`, com `revoked = false` e `app.is_global_admin IS DISTINCT FROM 'true'`.
  - **`audit_logs`:** modelo append-only para `jurisflow_app` (`INSERT` com `session_office_id = current_office_id` e `SELECT` com `is_global_admin IS DISTINCT FROM 'true'` + mesmo `session_office_id`).

## 4. Segurança e Variáveis de Ambiente

- O servidor lê apenas variáveis de ambiente em tempo de execução: `DATABASE_URL`, `NEON_AUTH_URL` e `JURISFLOW_DATA_MODE` (`fixtures` ou `neon`).
- **Nunca** versionar senhas, tokens ou `DATABASE_URL` real no repositório, em documentação ou em código de cliente.
- Sem `DATABASE_URL` ou com `JURISFLOW_DATA_MODE=fixtures`, a aplicação opera integralmente em modo demonstrativo com fixtures locais.

## 5. Como Testar o RLS na Branch `dev`

Após aplicar `0001_init_jurisflow.sql`, `0002_rls_policies.sql` e `0001_demo_offices.sql`, execute os testes abaixo via SQL Editor do Neon ou `psql` (usando `ROLLBACK` para não alterar dados):

```sql
-- 1) Sessão válida de silva-associados: retorna apenas registros de silva-associados
BEGIN;
SET LOCAL ROLE jurisflow_app;
SELECT set_config('app.current_office_id', 'silva-associados', true);
SELECT set_config('app.current_user_id', '2d62c119-ef2f-4eec-adc0-5c1fe9e6f5d5', true);
SELECT set_config('app.is_global_admin', 'false', true);
SELECT id, office_id FROM clients;
SELECT id, office_id FROM office_memberships;
ROLLBACK;

-- 2) Tentativa cross-office (INSERT forjando nucleo-tocantins): deve falhar com erro de RLS
BEGIN;
SET LOCAL ROLE jurisflow_app;
SELECT set_config('app.current_office_id', 'silva-associados', true);
SELECT set_config('app.is_global_admin', 'false', true);
INSERT INTO clients (id, office_id, payload) VALUES ('cli-hack', 'nucleo-tocantins', '{}'::jsonb);
ROLLBACK;

-- 3) Admin Global bloqueado por padrão: retorna 0 linhas
BEGIN;
SET LOCAL ROLE jurisflow_app;
SELECT set_config('app.current_office_id', 'silva-associados', true);
SELECT set_config('app.is_global_admin', 'true', true);
SELECT count(*) FROM clients;
ROLLBACK;
```
