# Contratos de Catálogo Jurídico (TPU/CNJ, LexML) e Exportação CSV Segura

## Estado atual: 100% offline e sem chamadas externas

Nesta fase do **JurisFlow Escritório**, o módulo `src/features/catalogo/` opera exclusivamente com **fixtures estáticas em memória** (`src/features/catalogo/tpu-fixtures.ts`), sem qualquer chamada HTTP, scraping ou dependência de serviços externos em tempo de execução.

- **Provedores de produção fora do cliente:** futuras integrações com SGT/TPU do CNJ ou LexML deverão ocorrer apenas por adaptadores server-side autorizados, atrás de cache versionado e com governança explícita.
- **Contrato de abstração:** consumidores da aplicação devem depender da interface `CatalogLookupAdapter` (`src/features/catalogo/types.ts`), permitindo substituir `createOfflineTpuAdapter()` por adaptadores sincronizados no futuro sem alterar regras de UI.

## Proveniência obrigatória (`SourceProvenance`)

Todo registro de catálogo carrega metadados explícitos de origem em `SourceProvenance`:

| Campo | Finalidade | Exemplo contratual |
| --- | --- | --- |
| `sourceName` | Identificação oficial da fonte | `CNJ — Sistema de Gestão de Tabelas Processuais Unificadas (SGT/TPU)` |
| `version` | Versão ou snapshot do catálogo | `TPU-SGT 2026.1 (fixture offline contratual)` |
| `retrievedAt` | Carimbo ISO-8601 da coleta/snapshot | `2026-03-15T00:00:00Z` |
| `officialUrl` | URL institucional de referência | `https://www.cnj.jus.br/sgt/consulta_publica_classes.php` |
| `license` | Termos públicos de uso e atribuição | `Dados públicos oficiais CNJ — uso informativo e referencial` |

## Contratos futuros previstos

### 1. CNJ SGT/TPU (Classes, Assuntos e Movimentos)

- **Escopo de entidades:** `TpuClassItem` (classes processuais e grau de jurisdição), `TpuSubjectItem` (assuntos com hierarquia via `parentCode`) e `TpuMovementItem` (movimentos por categoria `Serventia` / `Magistrado`), mapeados para `AreaJuridica` (`Direito bancário` e `Direito previdenciário`).
- **Estratégia futura de sincronização:** importação agendada em backend para banco/storage interno com validação de esquema, preservação de histórico de versões (`active: false` para itens descontinuados) e bloqueio de consultas diretas do navegador ao portal do CNJ.

### 2. LexML Brasil (Normalização e Referência Normativa)

- **Escopo previsto:** resolução futura de identificadores URN LexML (`urn:lex:br:...`) para legislação federal, súmulas e atos normativos associados a teses bancárias e previdenciárias.
- **Regras contratuais:** uso exclusivo de índices oficiais e APIs documentadas (ex.: SRU/OAI-PMH quando autorizado), exigindo `SourceProvenance` por documento retornado, sem inferência automática de vigência jurídica sem conferência humana.

## Reuso responsável e proteção de dados

1. **Zero scraping no runtime do usuário:** nenhuma rotina de interface pode varrer portais públicos em tempo real.
2. **Separação estrita entre catálogo público e dados de clientes:** tabelas TPU e referências LexML nunca devem armazenar CPFs, nomes de partes, números CNJ privados ou anexos de escritórios.
3. **Atribuição e versionamento:** relatórios, telas e exportações que utilizarem códigos TPU devem manter referência à versão do catálogo (`version` e `retrievedAt`) para auditabilidade.

## Segurança na exportação CSV (`csv-export.ts`)

O utilitário `src/features/catalogo/csv-export.ts` implementa serialização compatível com **RFC-4180** e defesa contra **CSV Formula Injection (CWE-1236)**:

- **Proteção contra fórmulas:** `escapeCsvCell(value)` prefixa apóstrofo (`'`) em qualquer valor textual iniciado por `=`, `+`, `-`, `@`, `\t` ou `\r`, impedindo execução automática de fórmulas ou DDE ao abrir o arquivo em planilhas.
- **Conformidade RFC-4180:** valores contendo `"`, `,`, `\r` ou `\n` são encapsulados em aspas duplas com duplicação interna de aspas (`""`), e `serializeCsvSafe(headers, rows)` utiliza terminador de linha `\r\n` (CRLF).
