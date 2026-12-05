# P2 — Matriz de Isolamento Multi-Tenant e Contratos de Acesso (JurisFlow)

Este documento especifica os contratos de autorização, o isolamento multi-escritório e a matriz de testes QA da etapa **P2** do **JurisFlow Escritório**, preparando a fronteira de domínio antes da conexão com banco de dados real (**Neon Postgres com RLS**) e armazenamento privado (**Cloudflare R2**).

> Nesta etapa, toda a execução opera em memória com os escritórios fictícios `silva-associados` e `nucleo-tocantins`, sem banco de produção, autenticação externa ou chamadas de rede.

## 1. Módulos e contratos (`src/features/acesso/`)

- [`types.ts`](file:///src/features/acesso/types.ts): define `SessionContext`, `ActionKind`, `AccessDenialReason`, `AccessDecision`, `AuditTrailEvent`, `ScopedRecord`, `ScopedCreateInput`, `ScopedUpdateInput`, `ScopedFileResource` e `ScopedRepositoryResult<T>`, reutilizando `DemoOfficeId` e `DemoRole` de [`@/features/shared/types`](file:///src/features/shared/types.ts).
- [`policy.ts`](file:///src/features/acesso/policy.ts): implementa a avaliação pura de políticas em `authorizeCollectionAction`, `authorizeResourceAccess` e `assertOfficeScope`.
- [`scoped-repository.ts`](file:///src/features/acesso/scoped-repository.ts): define `ScopedRepositoryAdapter<T>` e `createInMemoryScopedRepository<T>(seed)`, aplicando validação server-side simulada em `getById`, `search`, `create`, `update`, `exportRows`, `readFile` e expondo `getAuditTrail()`.
- [`isolation-matrix.test.ts`](file:///src/features/acesso/__tests__/isolation-matrix.test.ts): suíte QA que comprova isolamento bidirecional entre `silva-associados` e `nucleo-tocantins`, bloqueio de sessão revogada, bloqueio padrão do Admin Global e matriz de papéis.

## 2. Precedência de bloqueio e invariantes de segurança

Toda operação passa pela mesma cadeia determinística de avaliação:

1. **Sessão ausente (`session_missing`)**: `session === null` é negada imediatamente em qualquer ação.
2. **Sessão revogada (`session_revoked`)**: `session.revoked === true` bloqueia leitura, busca, escrita, exportação e arquivos.
3. **Admin Global bloqueado (`global_admin_blocked`)**: `session.isGlobalAdmin === true` é negada por padrão para conteúdo, arquivos e exportações de escritórios clientes.
4. **Fronteira de tenant (`cross_office_forbidden`)**: quando `session.officeId !== resourceOfficeId`, leitura por ID, atualização, exportação e acesso a arquivo são negados, independentemente do papel.
5. **Payload não confiável ignorado**: em `create` e `update`, qualquer `untrustedOfficeId` ou `officeId` enviado pelo cliente é descartado; o servidor grava exclusivamente `session.officeId`.
6. **Capacidade do papel (`role_not_permitted`)**: aplicada somente após validados sessão ativa, não-admin-global e pertencimento ao escritório.

## 3. Matriz de permissões por papel

| Papel (`DemoRole`) | `read` | `search` | `create` | `update` | `export` | `file:read` | `file:upload` |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `Estagiário` | Sim | Sim | Não | Não | Não | Não | Não |
| `Advogado` | Sim | Sim | Sim | Sim | Não | Sim | Sim |
| `Administrador` | Sim | Sim | Sim | Sim | Sim | Sim | Sim |

Regras adicionais:
- Nenhum papel pode acessar recursos de outro `officeId`.
- `isGlobalAdmin: true` resulta em negação (`global_admin_blocked`) mesmo quando combinado com `role: "Administrador"`.
- Toda decisão (permitida ou negada) gera um `AuditTrailEvent` imutável em `getAuditTrail()`, registrando `action`, `allowed`, `reason`, `userId`, `sessionOfficeId`, `resourceOfficeId` e `resourceId`.

## 4. Mapeamento para Neon Postgres (RLS) e Cloudflare R2 (P3)

| Conceito P2 (memória) | Camada futura Neon Postgres + RLS | Camada futura Cloudflare R2 |
| --- | --- | --- |
| `SessionContext.officeId` | Claim verificada no servidor + `SET LOCAL app.current_office_id` por transação | Prefixo obrigatório `<office_id>/<record_id>/...` na chave do objeto |
| `authorizeResourceAccess` / `assertOfficeScope` | Política `USING (office_id = current_setting('app.current_office_id', true))` | Autorização server-side antes de emitir URL assinada de leitura ou upload |
| `create` ignora `untrustedOfficeId` | Política `WITH CHECK (office_id = current_setting('app.current_office_id', true))` e atribuição server-side | Validação de prefixo e metadados gravados pelo servidor no upload |
| `session.revoked` | Verificação de revogação de sessão/vínculo antes de abrir transação | Revogação imediata impede geração de novas URLs e invalida tokens curtos |
| `session.isGlobalAdmin` | Role sem política de leitura em tabelas de conteúdo de escritórios clientes | Sem concessão de leitura/gravação em buckets/prefixos de escritórios |
| `AuditTrailEvent` | Inserção append-only em tabela de auditoria com correlação de usuário e tenant | Log estruturado de emissão/negação de acesso a anexos |

## 5. Critérios de saída da etapa P2

- Isolamento bidirecional provado em QA entre `silva-associados` e `nucleo-tocantins` (por ID, busca, criação com `officeId` forjado, atualização, exportação e leitura de arquivo).
- Zero `as`, `any`, `console` ou burlas de tipagem; conformidade integral com `eslint`, `oxlint`, `tsc --noEmit`, `vitest` e `vite build`.
- Somente após aprovação desta matriz P2 inicia-se a etapa P3 (documentos e armazenamento privado com testes de revogação e restauração).
