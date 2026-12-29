# Deploy files: web-2

Copies of the files that run this app on **web-2** (saved from the host on 2026-12-29, server-maintenance unsaved-work sweep). The host runs them as-is; this repo did not hold them before.

Files:

- `compose.yml`
- `prayer-notifications.service`
- `prayer-notifications.timer`

Placeholders:

- `env/app.env.example` lists the variable names; real values stay on the host
- `env/env.local.example` lists the variable names; real values stay on the host
- `env/postgres.env.example` lists the variable names; real values stay on the host

Secrets (`.env` and similar) are never committed. Copy the example, fill in the values, keep mode 600.

These are the web-2 versions; the units already in deploy/ point at the old docker-138 paths. The scheduler secret lives in secrets/notification-scheduler-secret on the host (not here). The units run as a systemd user timer.

Host path: `/data/apps/<app>/` on web-2. Images are pinned to a tag or digest; the host copy is the source of truth for what is running.
