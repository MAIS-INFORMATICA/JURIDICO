<<<<<<< HEAD
FROM node:22.23.5-slim

COPY --from=oven/bun:1.4.2-slim /usr/local/bin/bun /usr/local/bin/bun
RUN ln -s /usr/local/bin/bun /usr/local/bin/bunx

RUN groupadd --system jurisflow && useradd --system --gid jurisflow --create-home jurisflow
=======
FROM oven/bun:1.4.2-alpine

RUN addgroup -S jurisflow && adduser -S -G jurisflow jurisflow
>>>>>>> feat/estrutura-e-telas-front

WORKDIR /app
RUN chown -R jurisflow:jurisflow /app

USER jurisflow

<<<<<<< HEAD
COPY --chown=jurisflow:jurisflow package.json bun.lock bunfig.toml ./
=======
COPY --chown=jurisflow:jurisflow package.json bun.lock ./
>>>>>>> feat/estrutura-e-telas-front
RUN bun install --frozen-lockfile

COPY --chown=jurisflow:jurisflow . .

EXPOSE 5173

CMD ["bun", "run", "dev", "--host", "0.0.0.0", "--port", "5173"]
