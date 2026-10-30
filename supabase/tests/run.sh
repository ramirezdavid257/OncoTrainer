#!/usr/bin/env bash
# Aplica stub + migraciones + semilla + pruebas sobre una base local limpia.
set -euo pipefail
cd "$(dirname "$0")/.."
PG="psql -h ${PGHOST:-/var/tmp/otpg} -p ${PGPORT:-54329} -U postgres -v ON_ERROR_STOP=1 -q"
$PG -c "drop database if exists ot with (force);" -c "create database ot"
$PG -d ot -f tests/supabase_stub.sql
for f in migrations/*.sql; do $PG -d ot -f "$f" >/dev/null; echo "ok  $f"; done
$PG -d ot -f seed.sql; echo "ok  seed.sql"
if [ -f tests/behavior.sql ]; then $PG -d ot -f tests/behavior.sql; fi
