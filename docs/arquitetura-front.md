# Arquitetura Front-End Modular — JurisFlow Escritório

## Escopo desta fase (somente front-end)

O portal **JurisFlow Escritório** opera nesta etapa exclusivamente no front-end, utilizando **dados 100% fictícios em memória**.

- Não há backend, banco de dados, autenticação real ou persistência em servidor.
- Não são permitidas chamadas a APIs externas (DataJud, tribunais, provedores de IA, webhooks ou integrações de produção).
- Qualquer alteração em formulários, filtros, seletores de escritório demonstrativo ou simulações ocorre somente no estado em memória da sessão do navegador.

## Monólito modular em `src/features/*`

A base de código organiza os domínios de negócio em módulos independentes sob `src/features/*`, mantendo as rotas em `src/routes/*` enxutas como pontos de composição:

```text
src/
  features/
    shared/                  # Camada compartilhada transversal
      types.ts               # Tipos de domínio compartilhados (AreaJuridica, ScreenViewState, etc.)
      office-demo.ts         # Escritórios e papéis fictícios para simulação visual
      cnj.ts                 # Validador/formatador CNJ puro (módulo 97-10 com BigInt)
      components/            # Cabeçalho, banner demonstrativo, estados QA e faixa de KPIs
      __tests__/             # Testes unitários da camada compartilhada
    captacao/                # Módulo da tela /captacao
    analise-contratos/       # Módulo da tela /analise-contratos
    analise-previdenciaria/  # Módulo da tela /analise-previdenciaria
    conciliacao/             # Módulo da tela /conciliacao
    processos/               # Módulo da tela /processos
    clientes/                # Módulo da tela /clientes
```

### Regras de acoplamento e importação

- **Zero barrel files (`index.ts`):** a regra `oxc/no-barrel-file` proíbe arquivos de reexportação. Toda importação deve apontar diretamente para o arquivo de origem (por exemplo, `@/features/shared/cnj`).
- **Rotas como casca fina:** os arquivos em `src/routes/*` definem metadados (`head`) e compõem a tela importando o módulo correspondente em `src/features/*`.
- **Dashboard inicial preservado:** a tela `/` continua utilizando `src/data/dashboard.ts` e `src/components/dashboard/*` sem regressões.

## Regra obrigatória de ≤ 150 linhas por arquivo autoral em `src/`

Todo arquivo autoral `.ts` ou `.tsx` criado ou mantido em `src/` deve ter **no máximo 150 linhas**.

### Critério de contagem

- A contagem considera o **total físico de linhas do arquivo** (equivalente a `wc -l`), incluindo importações, declarações de tipo, JSX, linhas em branco e testes unitários em `src/`.
- Se um componente, módulo de dados ou suíte de testes se aproximar de 150 linhas, ele deve ser decomposto por responsabilidade em submódulos coesos dentro da própria feature.

### Exceções verificáveis

Apenas arquivos não autorais ou artefatos específicos gerenciados por ferramentas externas estão dispensados do limite de 150 linhas:

1. **Arquivos gerados automaticamente:** `src/routeTree.gen.ts` (gerado pelo TanStack Router).
2. **Componentes vendorizados do shadcn/ui:** `src/components/ui/**`.
3. **Arquivos gerados por integrações Lovable:** `src/integrations/**`, `src/routes/lovable/**`, `src/routes/email/**` e `src/lib/email-templates/**`.
4. **Folha de estilos global:** `src/styles.css` (design system Tailwind v4 e classes base compartilhadas).
5. **Lockfiles e configurações na raiz:** `bun.lock`, `oxlint.config.ts`, `tools/oxlint/**`.

## Contratos de fixtures sem persistência

- Cada módulo define tipos explícitos (`interface` / `type` com propriedades `readonly` e arrays `ReadonlyArray<T>`) e coleções de fixtures estáticas em memória.
- As telas reutilizam `ScreenViewState` (`"normal" | "loading" | "empty" | "error"`) para validação visual determinística dos estados de carregamento, vazio e erro via `ScreenState`.
- A troca de escritório demonstrativo (`Escritório Silva & Associados` e `Núcleo Previdenciário Tocantins`) é uma **simulação visual sem isolamento multi-tenant de produção**.
- A validação de números processuais no padrão CNJ (`NNNNNNN-DD.AAAA.J.TR.OOOO`) usa exclusivamente o algoritmo puro módulo 97-10 com `BigInt` em `src/features/shared/cnj.ts`, sem consultas externas.
