#!/usr/bin/env bash
# Aplica stub + migraciones + semilla + pruebas sobre una base de prueba separada (NUNCA ot).
set -euo pipefail
cd "$(dirname "$0")/.."
TEST_DB="${OT_TEST_DB:-ot_test}"
if [ "$TEST_DB" = "ot" ]; then
  echo "ERROR: Las pruebas nunca deben ejecutarse sobre la base 'ot' de desarrollo (Regla 20 de AGENTS.md)." >&2
  exit 1
fi
PG="psql -h ${PGHOST:-/var/tmp/otpg} -p ${PGPORT:-54329} -U postgres -v ON_ERROR_STOP=1 -q"
$PG -c "drop database if exists ${TEST_DB} with (force);" -c "create database ${TEST_DB}"
$PG -d "${TEST_DB}" -f tests/supabase_stub.sql
for f in migrations/*.sql; do $PG -d "${TEST_DB}" -f "$f" >/dev/null; echo "ok  $f"; done
$PG -d "${TEST_DB}" -f seed.sql; echo "ok  seed.sql"
if [ -f tests/behavior.sql ]; then $PG -d "${TEST_DB}" -f tests/behavior.sql; fi
