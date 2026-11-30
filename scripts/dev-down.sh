#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PG_BIN="${PG_BIN:-/usr/lib/postgresql/17/bin}"
DATA_DIR="${PGDATA_DIR:-$ROOT/data/postgres}"
if [[ -d "$DATA_DIR" ]]; then
  "$PG_BIN/pg_ctl" -D "$DATA_DIR" stop || true
fi
