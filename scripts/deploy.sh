#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
ENV_FILE="$PROJECT_ROOT/.env"

if [[ -f "$ENV_FILE" ]]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

HA_WWW_DIR="${HA_WWW_DIR:-/mnt/ha-config/www}"
DIST_FILE="tv-calendar-switcher.js"

cd "$PROJECT_ROOT"

echo "Building..."
npm run build

echo
echo "Deploying to $HA_WWW_DIR ..."

mkdir -p "$HA_WWW_DIR"
cp "dist/$DIST_FILE" "$HA_WWW_DIR/"

if [[ -f "dist/$DIST_FILE.map" ]]; then
  cp "dist/$DIST_FILE.map" "$HA_WWW_DIR/"
fi

if [[ -f "channel-icons.json" ]]; then
  cp "channel-icons.json" "$HA_WWW_DIR/"
fi

echo
echo "Done."
echo
echo "Deployed $DIST_FILE to $HA_WWW_DIR"
