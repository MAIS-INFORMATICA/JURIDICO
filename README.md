# JurisFlow — Portal do Escritório (Front-End)

> [!IMPORTANT]
> **Escopo demonstrativo:** este repositório implementa exclusivamente o **front-end** do portal **JurisFlow Escritório** com **dados 100% fictícios em memória**. Não há backend, persistência em servidor, autenticação real ou integração com APIs externas.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8cfb11ca-c19e-41f8-8e51-6d6db32dda30).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Arquitetura e branch de trabalho

<<<<<<< HEAD
- **Fluxo de trabalho:** uma branch e uma PR por entrega, ligadas a uma issue; integração na `main` somente após revisão de Mateus.
=======
- **Branch de trabalho:** `feat/estrutura-e-telas-front`
>>>>>>> feat/estrutura-e-telas-front
- **Documentação de arquitetura:** consulte [docs/arquitetura-front.md](./docs/arquitetura-front.md) para detalhes sobre a organização modular em `src/features/*`, regra obrigatória de **≤ 150 linhas** por arquivo autoral em `src/`, ausência de barrel files e contratos de fixtures em memória.

## Execução local com Bun

Pré-requisito: [Bun 1.4.2+](https://bun.sh/).

```sh
# 1. Preparar dependências exatamente conforme o lockfile
bun install --frozen-lockfile

# 2. Iniciar servidor de desenvolvimento (porta padrão 5173)
bun run dev

# 3. Executar suíte de testes unitários (Vitest)
bun run test

# 4. Verificar lint estrito (ESLint + Oxlint)
bun run lint

# 5. Verificar tipagem TypeScript estrita
bunx tsc --noEmit

# 6. Gerar build de produção
bun run build
```

## Execução em contêiner individual (Docker)

<<<<<<< HEAD
O projeto possui configuração isolada (`Dockerfile` baseado em `node:22.23.5-slim` Debian `glibc` com Bun `1.4.2` pinado, usuário non-root `jurisflow` e `bunfig.toml`, `docker-compose.yml` com serviço `jurisflow-frontend` sem `container_name` fixo para isolamento por checkout e publicação restrita a `127.0.0.1:${JURISFLOW_PORT:-5173}`, sem segredos e sem montagem do Docker socket).
=======
O projeto possui configuração isolada (`Dockerfile` baseado em `oven/bun:1.4.2-alpine` com usuário non-root `jurisflow`, `docker-compose.yml` com serviço `jurisflow-frontend` na porta `5173`, sem segredos e sem montagem do Docker socket).
>>>>>>> feat/estrutura-e-telas-front

```sh
# Preparar a imagem do contêiner
docker compose build

<<<<<<< HEAD
# Iniciar o servidor de desenvolvimento em segundo plano (use JURISFLOW_PORT=5174 para outro checkout paralelo)
=======
# Iniciar o servidor de desenvolvimento em segundo plano
>>>>>>> feat/estrutura-e-telas-front
docker compose up -d

# Executar os testes dentro do contêiner
docker compose exec jurisflow-frontend bun run test

# Executar lint e compilação de build dentro do contêiner
docker compose exec jurisflow-frontend bun run lint
docker compose exec jurisflow-frontend bun run build

# Encerrar e remover o contêiner mantendo o volume de dependências
docker compose down
```
