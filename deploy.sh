#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/orangetech}"
BRANCH="${BRANCH:-main}"

cd "$APP_DIR"

echo "[deploy] Pulling latest from origin/$BRANCH..."
git pull origin "$BRANCH"

echo "[deploy] Installing dependencies..."
npm install

echo "[deploy] Building frontend..."
SITE_URL="${SITE_URL:-https://orangetech.site}" npm run build

echo "[deploy] Syncing database schema..."
npm run db:push

echo "[deploy] Patching course prices & campaign proof titles..."
npm run db:patch-courses
npm run db:patch-feedbacks

echo "[deploy] Zero-downtime PM2 reload..."
pm2 reload ecosystem.config.cjs --update-env

echo "[deploy] Done."