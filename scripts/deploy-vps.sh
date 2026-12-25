#!/usr/bin/env bash
set -euo pipefail

# VPS configuration (from Dokumen-Penting/VPS-01/README.md)
VPS_HOST="191.222.39.231"
VPS_PORT="20184"
VPS_USER="aqil4rrafi"
SSH_KEY="${HOME}/.ssh/kresna-vps"
WEB_ROOT="/var/www/kresnarrafi.my.id"
DOMAIN="www.kresnarrafi.my.id"

cd "$(dirname "$0")/.."

echo "[1/4] Building static export (PORTFOLIO_STATIC_EXPORT=1)..."
PORTFOLIO_STATIC_EXPORT=1 pnpm build

echo "[2/4] Uploading out/ to ${VPS_USER}@${VPS_HOST}:~/out/..."
rsync -avz --delete \
  -e "ssh -i ${SSH_KEY} -p ${VPS_PORT}" \
  out/ "${VPS_USER}@${VPS_HOST}:~/out/"

echo "[3/4] Syncing into Nginx webroot ${WEB_ROOT}..."
ssh -t -i "${SSH_KEY}" -p "${VPS_PORT}" "${VPS_USER}@${VPS_HOST}" \
  "sudo install -d -m 755 ${WEB_ROOT} && sudo rsync -a --delete --chown=root:root --chmod=D755,F644 --exclude='.*' ~/out/ ${WEB_ROOT}/"

echo "[4/4] Verifying live HTTPS endpoint..."
curl -fsS -o /dev/null -w "HTTP %{http_code} — https://${DOMAIN}/\n" "https://${DOMAIN}/"
echo "Deploy complete."
