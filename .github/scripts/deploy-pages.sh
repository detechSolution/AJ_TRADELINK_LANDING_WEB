#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
OUTPUT_DIR="${1:-dist}"

if [[ "$OUTPUT_DIR" != /* ]]; then
  OUTPUT_DIR="$ROOT/$OUTPUT_DIR"
fi

if [[ ! -d "$OUTPUT_DIR" ]]; then
  echo "Build output not found: $OUTPUT_DIR"
  exit 1
fi

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN is required}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"
: "${PAGES_PROJECT:?PAGES_PROJECT is required}"

cd "$ROOT"

npx --yes wrangler@4 pages deploy "$OUTPUT_DIR" \
  --project-name="$PAGES_PROJECT" \
  --branch="${PAGES_BRANCH:-main}"
