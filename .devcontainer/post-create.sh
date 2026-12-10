#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

npm install
npm --prefix web install
go mod download
npm run build

if [ -n "${DATABASE_URL:-}" ]; then
  npm run db:migrate
else
  echo "DATABASE_URL not set. Add Codespaces secrets before using the database."
fi
