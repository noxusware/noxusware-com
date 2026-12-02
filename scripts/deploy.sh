#!/usr/bin/env bash
set -euo pipefail

# Deploy the static export to the NoxusWare Hetzner VPS.
# Usage: DEPLOY_USER=user DEPLOY_HOST=1.2.3.4 ./scripts/deploy.sh
# Override DEPLOY_PATH if your web root differs.

DEPLOY_USER="${DEPLOY_USER:-}"
DEPLOY_HOST="${DEPLOY_HOST:-}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/noxusware.com/html}"

if [[ -z "$DEPLOY_USER" || -z "$DEPLOY_HOST" ]]; then
  echo "Set DEPLOY_USER and DEPLOY_HOST (or export them) before deploying." >&2
  exit 1
fi

npm run build
rsync -avz --delete out/ "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/"

echo "Deployed to ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}"
