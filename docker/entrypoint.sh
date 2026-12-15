#!/bin/sh
#
# SPNBDigital - Container entrypoint
# Menjalankan migrasi/setup database secara opsional sebelum app start.
# Semua flag bersifat opt-in agar restart tidak mengubah data.

set -e

echo "▶ SPNBDigital entrypoint"
echo "  NODE_ENV       = ${NODE_ENV:-production}"
echo "  PORT           = ${PORT:-3000}"
echo "  DB_DIALECT     = ${DB_DIALECT:-sqlite}"
echo "  DB_STORAGE     = ${DB_STORAGE:-./database/spnb.sqlite}"

# ---------------------------------------------
# 1. Migrasi skema (create table yang belum ada)
#    Tidak memakai alter agar data aman.
# ---------------------------------------------
if [ "${RUN_DB_MIGRATE}" = "true" ]; then
  echo "▶ Menjalankan migrasi skema (create-if-not-exists)..."
  npm run --silent db:migrate
else
  echo "  db:migrate     = dilewati (set RUN_DB_MIGRATE=true untuk menjalankan)"
fi

# ---------------------------------------------
# 2. Buat / reset admin dari env
#    Tidak memakai seed default (admin/admin123).
# ---------------------------------------------
if [ "${RUN_DB_ADMIN}" = "true" ]; then
  if [ -z "${ADMIN_USERNAME}" ] || [ -z "${ADMIN_PASSWORD}" ]; then
    echo "✖ RUN_DB_ADMIN=true tetapi ADMIN_USERNAME / ADMIN_PASSWORD kosong." >&2
    exit 1
  fi
  echo "▶ Menyiapkan akun admin: ${ADMIN_USERNAME}"
  npm run --silent db:admin
else
  echo "  db:admin       = dilewati (set RUN_DB_ADMIN=true untuk menjalankan)"
fi

# ---------------------------------------------
# 3. Jalankan aplikasi
# ---------------------------------------------
echo "▶ Menjalankan server..."
exec node server/server.js
