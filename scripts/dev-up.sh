#!/usr/bin/env bash
# Start a project-local PostgreSQL, run migrations, and seed test content.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PG_BIN="${PG_BIN:-/usr/lib/postgresql/17/bin}"
if [[ ! -x "$PG_BIN/postgres" ]]; then
  echo "PostgreSQL 17 server was not found at $PG_BIN." >&2
  echo "On Debian/Ubuntu: sudo apt-get install -y postgresql-17" >&2
  exit 1
fi

DATA_DIR="${PGDATA_DIR:-$ROOT/data/postgres}"
LOG_FILE="${PGLOG:-$ROOT/data/postgres.log}"
PORT="${PGPORT:-54329}"
USER_NAME="${PGUSER:-kanscope}"
DB_NAME="${PGDATABASE:-kanscope}"
mkdir -p "$ROOT/data/uploads"

if [[ ! -f "$DATA_DIR/PG_VERSION" ]]; then
  mkdir -p "$DATA_DIR"
  "$PG_BIN/initdb" -D "$DATA_DIR" --auth-local=trust --auth-host=trust \
    --username="$USER_NAME" --encoding=UTF8 --locale=C.UTF-8
fi

if ! "$PG_BIN/pg_isready" -h 127.0.0.1 -p "$PORT" -U "$USER_NAME" >/dev/null 2>&1; then
  "$PG_BIN/pg_ctl" -D "$DATA_DIR" -l "$LOG_FILE" -o "-p $PORT -k $DATA_DIR" start
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    if "$PG_BIN/pg_isready" -h 127.0.0.1 -p "$PORT" -U "$USER_NAME" >/dev/null 2>&1; then
      break
    fi
    sleep 0.4
  done
fi

if ! "$PG_BIN/psql" -h 127.0.0.1 -p "$PORT" -U "$USER_NAME" -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" | grep -q 1; then
  "$PG_BIN/createdb" -h 127.0.0.1 -p "$PORT" -U "$USER_NAME" "$DB_NAME"
fi

if [[ ! -f "$ROOT/.env.local" ]]; then
  umask 077
  {
    echo "DATABASE_URL=postgres://${USER_NAME}@127.0.0.1:${PORT}/${DB_NAME}"
    echo "ADMIN_USERNAME=admin"
    echo "# Set ADMIN_PASSWORD_HASH or ADMIN_PASSWORD_HASH_FILE after running: pnpm admin:hash"
  } > "$ROOT/.env.local"
  echo "Wrote $ROOT/.env.local (gitignored). Add an admin password hash before logging in."
fi

# Load DATABASE_URL from .env.local if present
if [[ -f "$ROOT/.env.local" ]]; then
  # shellcheck disable=SC2046
  export $(grep -E '^(DATABASE_URL)=' "$ROOT/.env.local" | xargs -d '\n')
fi
export DATABASE_URL="${DATABASE_URL:-postgres://${USER_NAME}@127.0.0.1:${PORT}/${DB_NAME}}"

pnpm exec tsx src/lib/db/migrate.ts
pnpm exec tsx src/lib/db/seed.ts

echo "PostgreSQL is ready on 127.0.0.1:${PORT} (database ${DB_NAME})."
echo "Next: pnpm dev   or   pnpm build && pnpm start"
