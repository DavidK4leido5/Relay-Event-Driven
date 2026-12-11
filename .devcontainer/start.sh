#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL not set. Add the Codespaces secrets DATABASE_URL and DATABASE_URL_UNPOOLED."
  exit 1
fi

if pgrep -f "cmd/api" >/dev/null 2>&1; then
  echo "Relay is already running."
  exit 0
fi

setsid nohup npm start > /tmp/relay.log 2>&1 < /dev/null &
echo "Relay starting. Log: /tmp/relay.log"
