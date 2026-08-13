FROM node:22-alpine

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV NUXT_SHARED_PUBLIC_DIR="/app/public"

RUN corepack enable

WORKDIR /app

COPY frontend/package.json frontend/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --store-dir /pnpm/store

COPY frontend/. .
COPY public-shared/fonts ./public/fonts
COPY public-shared/images ./public/images
COPY public-shared/styles ./public/styles

EXPOSE 3000

CMD ["sh", "-c", "pnpm install --frozen-lockfile --store-dir /pnpm/store && pnpm dev --host 0.0.0.0 --port 3000"]
