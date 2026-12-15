# syntax=docker/dockerfile:1
#
# SPNBDigital Card Management - Production Image
# Base Debian (bukan Alpine) karena modul native `sqlite3` butuh glibc
# dan prebuild resminya tersedia untuk Debian.

# ============================================================
# Stage 1 - Dependencies
# Toolchain disiapkan agar `sqlite3` tetap bisa dikompilasi
# apabila prebuild untuk versi Node ini tidak tersedia.
# ============================================================
FROM node:22-bookworm-slim AS deps

WORKDIR /app

RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 make g++ ca-certificates \
 && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# ============================================================
# Stage 2 - Runtime
# Hanya artefak yang dibutuhkan saat runtime.
# ============================================================
FROM node:22-bookworm-slim AS runtime

ENV NODE_ENV=production \
    PORT=3000

WORKDIR /app

# tini = init process, agar SIGTERM dari Docker diteruskan dengan benar
RUN apt-get update \
 && apt-get install -y --no-install-recommends tini ca-certificates \
 && rm -rf /var/lib/apt/lists/*

COPY --from=deps /app/node_modules ./node_modules

# Kode aplikasi (tanpa .env, node_modules, database, docs)
COPY package.json package-lock.json ./
COPY server ./server
COPY app ./app
COPY assets ./assets
COPY public ./public
COPY data ./data
COPY index.html ./
COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh

# Direktori yang harus writable oleh user `node`
RUN chmod +x /usr/local/bin/entrypoint.sh \
 && mkdir -p /app/database /app/public/qrcodes /app/public/exports \
 && chown -R node:node /app

# Jangan jalan sebagai root
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=25s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

ENTRYPOINT ["tini", "--", "/usr/local/bin/entrypoint.sh"]
