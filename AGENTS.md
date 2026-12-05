<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs ESLint, then Oxlint with the strict rule set in
`tools/oxlint/strict.ts`, which `oxlint.config.ts` loads. Run it after
changing code and fix each finding in the code: do not disable a rule, add an
ignore, or add a cast to make it pass. The set is stricter than a usual React
setup: no `as` casts, `any` or `console`; named imports, not `import * as`;
return types on exports; braces on every `if`; explicit conditions
(`value !== null`, not `value`). Some rules read types, so fix type errors
first. `oxlint.config.ts` turns off the rules the starter files and
`src/components/ui/` break as shipped: add nothing to those lists. Oxlint
skips the files Lovable Cloud and Lovable Auth generate under
`src/integrations/`. Both tools skip the Lovable Emails files
(`src/routes/lovable/email/`, `src/routes/email/unsubscribe.ts`,
`src/lib/email-templates/`), companion apps (`expo/`, `mobile/`, `desktop/`),
`.lovable/` and agent tooling folders. The script reports ESLint errors only;
formatting is a warning, which `bunx eslint .` shows and `bunx eslint --fix .`
applies. Oxlint runs only after ESLint passes. When Lovable reports a `lint`
build error, that is this script failing after your last edit. The rules
belong to this project, so change one only when the user asks for a different
standard. Only Oxlint loads `tools/oxlint/`, `@cloudflare/oxlint-config`,
`@oxlint/plugins` and `oxlint-tsgolint`, so keep them even when a tool reports
them unused.

## Dashboard architecture
- Keep dashboard mock records in `src/data/dashboard.ts` and presentation in focused dashboard components so a future API can replace data without redesigning the page.
- Use the root layout for the shared sidebar and header; secondary routes remain title-only until their screens are requested.
- Calculate the displayed workweek from the current local date and keep mock calendar records only in the current week to avoid implying future records exist.

<<<<<<< HEAD
## JurisFlow | regras de desenvolvimento

### Antes de editar
- Repositório canônico: `MAIS-INFORMATICA/JURIDICO`. Confira a issue, o branch, o SHA-base, o estado do checkout e se outro agente trabalha nos mesmos arquivos. Não recrie o projeto nem sobrescreva trabalho existente.
- Preserve o bloco gerenciado pela Lovable neste arquivo e as regras já vigentes. Confira o Git Sync do projeto original e a branch da prévia antes de editar uma tela na Lovable. Não reconecte nem troque branches por suposição.
- Uma issue por entrega, branch/worktree exclusivo e PR pequena ligada à issue. Não edite simultaneamente a mesma rota, layout, contrato compartilhado ou lockfile. Bloqueio de escopo ou colisão deve voltar a Mateus, não ser resolvido com alteração alheia.

### Estrutura do repositório
- Um monorepositório para o produto, com o portal do escritório como **monólito modular**. Preserve React, TypeScript, TanStack Start, Vite, a navegação, o painel e o calendário já existentes. Não mover toda a base para criar uma nova estrutura.
- `src/routes/`: rotas finas que compõem os módulos; não concentre regras de negócio nelas.
- `src/features/clientes/`, `processos/`, `prazos/`, `captacao/`, `conciliacao/` e `analises/`: domínios independentes. Dentro de cada domínio, separar `components/`, `types/`, `data/` (contratos e fixtures) e `tests/` conforme necessidade. Só criar pastas quando houver código.
- `src/components/ui/`: componentes visuais genéricos, sem regras de domínio. Comunicação entre módulos por contratos explícitos, sem importar internals. `docs/`: decisões, comandos e critérios. Não criar backend, pasta de administração ou segundo deploy por antecipação.
- Limite de **150 linhas de código por arquivo novo ou alterado**. Gerados, lockfiles, ativos e dependências vendorizadas ficam fora da contagem; não editá-los à mão nem esconder complexidade para passar no limite.

### Desenvolvimento e homologação
- Contêiner Docker/Dev Container **individual por checkout** e repositório. Versionar configuração na raiz (`Dockerfile`, `compose.yaml`, `.dockerignore` e `.devcontainer/` conforme necessário), pinando Node e o gerenciador do lockfile vigente. Instalação congelada, usuário não root, sem Docker socket, credenciais reais ou montagem de outros projetos. Usar nomes/portas isolados e publicar só em loopback.
- Conferir no manifesto os comandos reais e documentá-los no README. Rodar lint (ESLint + Oxlint sem afrouxar regras), tipos, build e testes pertinentes no contêiner. Para telas, validar desktop/mobile, teclado, navegação e estados de carregamento, vazio e erro.
- Primeiro escopo: **Clientes → Processos → Prazos**, preservando o painel atual, com dois escritórios fictícios e sem persistência real. Só depois ir para Captação, Conciliação e Análises. Admin Global é produto futuro separado; não implementar agora, nem trazer dados reais, trocar banco, ligar IA, mudar DNS ou publicar.
- Na PR, registrar escopo, SHA, o que foi alterado, comandos e resultados, o que falta e reversão. Distinguir mock, teste em contêiner, homologação e publicação.

### Fronteiras e ordem de implementação
- Fluxo padrão: `src/routes` compõe a interface → a interface chama a operação de aplicação do domínio → no servidor, a operação valida entrada e, quando houver sessão real, vínculo e permissão → o domínio usa adaptadores explícitos (fixtures agora, persistência depois). UI não importa banco, Storage nem internals de outro domínio. Qualquer operação pode ser chamada fora da navegação: uma guarda de rota não substitui autorização no servidor.
- Dentro de `src/features/<domínio>`, separar componentes, contratos/tipos, fixtures ou adaptadores e testes quando houver código. Exportar interfaces pequenas; regras de um módulo não migram para `src/lib` nem para componentes genéricos. Preserve o painel e os diretórios que já funcionam; não crie pastas vazias.
- **P0 | Fundação:** checkout exclusivo, `bun.lock` preservado, ferramenta e runtime fixados, instalação congelada, container não root, lint, tipos, Vitest e build reproduzíveis. O `vite.config.ts` atual já carrega a pilha da Lovable/TanStack e o alvo Cloudflare: não duplique plugins nem edite `src/routeTree.gen.ts` à mão.
- **P1 | Telas:** Clientes → Processos → Prazos, com fixtures de dois escritórios e navegação, erros, telas vazias e mobile. P0 pode avançar em paralelo apenas em arquivos independentes; valide a fatia no contêiner antes da integração. Não reabra a tarefa que outro agente já está executando.
- **P2 | Acesso:** antes de conectar dados reais, provar em QA que um escritório só acessa seu próprio registro e que o outro é negado também por ID, busca, exportação ou arquivo. Sessão, vínculo e escopo conferidos pelo servidor; papéis fictícios na P1 não comprovam isolamento.
- **P3 | Documentos e operação:** só após P2; armazenamento privado, autorização a cada ação, testes de revogação e restauração com dados sintéticos. Datas de prazo são conferidas por pessoas; não automatizar cálculo, ciência ou peticionamento nesta etapa.
- Alterações de banco, autenticação, integrações externas, IA e Administração Global exigem decisão própria e não fazem parte deste trabalho. Plano detalhado no Obsidian: **JurisFlow - Arquitetura e plano de implementação**.

### Autoria e integração
- Sem autoria, coautoria, assinatura, logotipo, trailer ou rodapé de plataforma/agente em código, commits ou PRs. Usar a identidade humana autorizada de cada responsável, preservando créditos e licenças obrigatórios.
- Thomas e seus agentes: apenas front aprovado com dados fictícios, em branch própria e PR. Mateus: revisão final e único responsável por integrar. Não fazer push direto na `main`, auto-merge, migração ou deploy. Acordo operacional não é prova de proteção técnica de branch.
=======
## Arquitetura modular e limite de 150 linhas
- Organize novos módulos do portal JurisFlow Escritório em `src/features/*` (por domínio, com `src/features/shared/` para primitivos transversais) e mantenha `src/routes/*` apenas como composição de rota.
- Regra obrigatória de tamanho: todo arquivo autoral `.ts` e `.tsx` em `src/` deve ter **no máximo 150 linhas** (contagem física total). Exceções verificáveis apenas para arquivos gerados (`src/routeTree.gen.ts`), UI vendorizada (`src/components/ui/**`), integrações geradas pelo Lovable (`src/integrations/**`, `src/routes/lovable/**`, `src/routes/email/**`, `src/lib/email-templates/**`) e `src/styles.css`.
- Proibido criar barrel files (`index.ts` / `index.tsx` de reexportação); importe diretamente o módulo alvo.
- Escopo estrito front-only: nesta fase é proibido usar dados reais de clientes/processos, conectar APIs externas, adicionar backend ou persistência em servidor; use exclusivamente fixtures 100% fictícias em memória.

>>>>>>> feat/estrutura-e-telas-front
