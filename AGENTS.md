# AGENTS.md

## Linting

The `lint` script runs ESLint, then Oxlint with the strict rule set in
`tools/oxlint/strict.ts`, which `oxlint.config.ts` loads. Run it after
changing code and fix each finding in the code: do not disable a rule, add an
ignore, or add a cast to make it pass. The set is stricter than a usual React
setup: no `as` casts, `any` or `console`; named imports, not `import * as`;
return types on exports; braces on every `if`; explicit conditions
(`value !== null`, not `value`). Some rules read types, so fix type errors
first. `oxlint.config.ts` turns off the rules the starter files and
`src/components/ui/` break as shipped: add nothing to those lists. Both tools
skip companion apps (`expo/`, `mobile/`, `desktop/`) and agent tooling folders.
The script reports ESLint errors only; formatting is a warning, which
`bunx eslint .` shows and `bunx eslint --fix .` applies. Oxlint runs only after
ESLint passes. The rules belong to this project, so change one only when the
user asks for a different standard. Only Oxlint loads `tools/oxlint/`,
`@cloudflare/oxlint-config`, `@oxlint/plugins` and `oxlint-tsgolint`, so keep
them even when a tool reports them unused.

## Dashboard architecture
- Keep dashboard mock records in `src/data/dashboard.ts` and presentation in focused dashboard components so a future API can replace data without redesigning the page.
- Use the root layout for the shared sidebar and header; secondary routes remain title-only until their screens are requested.
- Calculate the displayed workweek from the current local date and keep mock calendar records only in the current week to avoid implying future records exist.

## JurisFlow | regras de desenvolvimento

### Antes de editar
- Repositório canônico: `MAIS-INFORMATICA/JURIDICO`. Confira a issue, o branch, o SHA-base, o estado do checkout e se outro agente trabalha nos mesmos arquivos. Não recrie o projeto nem sobrescreva trabalho existente.
- Preserve as regras vigentes neste arquivo e o código já funcional. Não reconecte nem troque branches por suposição.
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
- **P0 | Fundação:** checkout exclusivo, `bun.lock` preservado, ferramenta e runtime fixados, instalação congelada, container não root, lint, tipos, Vitest e build reproduzíveis. O `vite.config.ts` atual já carrega a pilha TanStack Start + Vite + Nitro (alvo Cloudflare): não duplique plugins nem edite `src/routeTree.gen.ts` à mão.
- **P1 | Telas:** Clientes → Processos → Prazos, com fixtures de dois escritórios e navegação, erros, telas vazias e mobile. P0 pode avançar em paralelo apenas em arquivos independentes; valide a fatia no contêiner antes da integração. Não reabra a tarefa que outro agente já está executando.
- **P2 | Acesso:** antes de conectar dados reais, provar em QA que um escritório só acessa seu próprio registro e que o outro é negado também por ID, busca, exportação ou arquivo. Sessão, vínculo e escopo conferidos pelo servidor; papéis fictícios na P1 não comprovam isolamento.
- **P3 | Documentos e operação:** só após P2; armazenamento privado, autorização a cada ação, testes de revogação e restauração com dados sintéticos. Datas de prazo são conferidas por pessoas; não automatizar cálculo, ciência ou peticionamento nesta etapa.
- Alterações de banco, autenticação, integrações externas, IA e Administração Global exigem decisão própria e não fazem parte deste trabalho. Plano detalhado no Obsidian: **JurisFlow - Arquitetura e plano de implementação**.

### Autoria e integração
- Sem autoria, coautoria, assinatura, logotipo, trailer ou rodapé de plataforma/agente em código, commits ou PRs. Usar a identidade humana autorizada de cada responsável, preservando créditos e licenças obrigatórios.
- Thomas e seus agentes: apenas front aprovado com dados fictícios, em branch própria e PR. Mateus: revisão final e único responsável por integrar. Não fazer push direto na `main`, auto-merge, migração ou deploy. Acordo operacional não é prova de proteção técnica de branch.
