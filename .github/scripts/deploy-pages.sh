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

BRANCH="${PAGES_BRANCH:-main}"

deploy() {
  npx --yes wrangler@4 pages deploy "$OUTPUT_DIR" \
    --project-name="$PAGES_PROJECT" \
    --branch="$BRANCH"
}

set +e
output="$(deploy 2>&1)"
status=$?
set -e
printf '%s\n' "$output"

if [[ "$status" -eq 0 ]]; then
  exit 0
fi

if printf '%s\n' "$output" | grep -q 'does not exist'; then
  echo "Pages project ${PAGES_PROJECT} is missing. Creating it on production branch ${BRANCH}."
  npx --yes wrangler@4 pages project create "$PAGES_PROJECT" \
    --production-branch "$BRANCH"
  deploy
  exit 0
fi

exit "$status"
