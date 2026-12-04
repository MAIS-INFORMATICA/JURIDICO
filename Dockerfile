FROM oven/bun:1.4.2-alpine

RUN addgroup -S jurisflow && adduser -S -G jurisflow jurisflow

WORKDIR /app
RUN chown -R jurisflow:jurisflow /app

USER jurisflow

COPY --chown=jurisflow:jurisflow package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY --chown=jurisflow:jurisflow . .

EXPOSE 5173

CMD ["bun", "run", "dev", "--host", "0.0.0.0", "--port", "5173"]
