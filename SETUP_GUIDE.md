# Orange Tech — `orangetech.site` deployment checklist

This guide gets you from **Cursor → GitHub → Ubuntu VPS** with PostgreSQL, PM2 zero-downtime reloads, and HTTPS.

## 1. DNS (at your domain registrar)

| Type | Name | Value |
|------|------|--------|
| A | `@` | `<YOUR_VPS_PUBLIC_IP>` |
| A | `www` | `<YOUR_VPS_PUBLIC_IP>` |

Wait for propagation (often 5–30 minutes). Check with `dig orangetech.site`.

## 2. One-time VPS setup (Ubuntu 22.04/24.04)

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl nginx postgresql postgresql-contrib certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### PostgreSQL

```bash
sudo -u postgres psql -c "CREATE USER orangetech WITH PASSWORD 'CHANGE_ME_STRONG';"
sudo -u postgres psql -c "CREATE DATABASE orangetech OWNER orangetech;"
```

### App directory

```bash
sudo mkdir -p /var/www/orangetech
sudo chown -R $USER:$USER /var/www/orangetech
cd /var/www/orangetech
git clone <YOUR_GITHUB_REPO_URL> .
cp .env.example .env
nano .env   # set DATABASE_URL, ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET, SITE_URL
chmod +x deploy.sh
```

### Database schema + seed

```bash
npm install
npm run db:push
npm run db:seed
SITE_URL=https://orangetech.site npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup   # run the printed command
```

### Nginx

```bash
sudo cp nginx-orangetech.site.conf /etc/nginx/sites-available/orangetech.site
sudo ln -sf /etc/nginx/sites-available/orangetech.site /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### HTTPS (Certbot)

```bash
sudo certbot --nginx -d orangetech.site -d www.orangetech.site
```

Admin panel: **https://orangetech.site/admin** → redirects to login when logged out.

## 3. GitHub Actions secrets

In the repo: **Settings → Secrets and variables → Actions**

| Secret | Example |
|--------|---------|
| `VPS_HOST` | VPS IP or hostname |
| `VPS_USER` | `ubuntu` |
| `VPS_SSH_KEY` | Private key (PEM) for deploy user |
| `VPS_PORT` | `22` |

On each push to `main`, the workflow SSHs in and runs `/var/www/orangetech/deploy.sh`.

## 4. Cursor → GitHub workflow

1. Initialize git in the project (if needed): `git init`
2. Add remote: `git remote add origin <repo-url>`
3. Commit and `git push -u origin main`
4. VPS `git clone` (first time) or `git pull` via `deploy.sh` on later pushes

## 5. Important production notes

- **`uploads/`** is gitignored except `.gitkeep` — user-uploaded images on the server are **not** overwritten by `git pull`.
- Change **default admin password** in `.env` before going live.
- Edits in the admin panel update PostgreSQL immediately; the public site loads fresh data on each visit (`Cache-Control: no-store` on `/api/public/content`).
- PM2 uses `wait_ready` + `listen_timeout: 10000` for zero-downtime `pm2 reload`.

## 6. Local development

```bash
cp .env.example .env
# Point DATABASE_URL to local Postgres or a Docker instance
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/admin/login.