# prayer-pwa container (docker-138)

Live since 2026-11-24; rebuilt and hardened 2026-12-18 after the RSC RCE incident
(evidence: `~/incident-prayer-pwa-20261218`).

- Image `prayer-pwa-app:<yyyymmdd>-<sha>` is built from the repo root `Dockerfile`
  (multi-stage `npm ci` + `next build`, standalone output). Check `db/migrations`
  against `schema_migrations` before deploying newer code (`npm run db:migrate`).
- Compose file: `deploy/docker/docker-compose.app.yml`, copied to `~/prayer-pwa-docker/docker-compose.yml`;
  the image tag is set in `~/prayer-pwa-docker/.env` (`APP_IMAGE=...`).
- Bridge network, joined to `prayer-pwa_default` (the Postgres compose project) and
  reaching the database as host `postgres`. Port 3000 is published on 127.0.0.1 and ::1 only;
  cloudflared on this host dials `http://localhost:3000`.
- Non-root (uid 1000), read-only root filesystem, tmpfs for `/tmp` and `/app/.next/cache`
  (noexec), all capabilities dropped, no-new-privileges, pid/cpu/memory limits.
- Env: `~/prayer-pwa/.env.local` plus `~/.config/prayer-pwa/app.env` (container-only
  `DATABASE_URL` with host `postgres`). Both mode 600, never committed.
- Notification scheduler secret: `~/.config/prayer-pwa/notification-scheduler-secret`, mounted
  read-only at `/run/appcreds/` (`CREDENTIALS_DIRECTORY=/run/appcreds`); the
  `prayer-notifications.timer` user unit reads the same file and POSTs to http://127.0.0.1:3000.
- Postgres (`~/prayer-pwa/docker-compose.yml`) publishes 5432 on 127.0.0.1 only; its
  `POSTGRES_PASSWORD` comes from the git-ignored `~/prayer-pwa/.env`.
- **`deploy/release.sh` is obsolete**: it would start the old slot units + proxy and collide on :3000.

Deploy:
```
cd ~/prayer-pwa && git pull
docker build -t prayer-pwa-app:$(date +%Y%m%d)-$(git rev-parse --short HEAD) .
cd ~/prayer-pwa-docker && sed -i "s/^APP_IMAGE=.*/APP_IMAGE=prayer-pwa-app:<tag>/" .env && docker compose up -d
```
Rollback: set `APP_IMAGE` back to the previous tag and `docker compose up -d`.
