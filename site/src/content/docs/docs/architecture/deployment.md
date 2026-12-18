---
title: Deployment and configuration
description: Deployment topologies, required and optional infrastructure, configuration reference and operations.
---

## Topologies

| Topology | Use it for | Infrastructure |
|---|---|---|
| **Development** | Local development and demos | Backend and frontend on Node.js, SQLite, filesystem storage. No external services. |
| **Single node** | Small installations, pilots | Docker Compose: backend, frontend (nginx), PostgreSQL, MinIO, Redis. |
| **Scaled out** | Several backend instances behind a load balancer | PostgreSQL, shared S3-compatible storage, Redis for events, optionally Vault and an OIDC identity provider. |

The backend image runs as a non-root user, exposes a container health check on `/health` and applies
the database migrations before starting. The frontend image serves the production build with nginx and
proxies `/api` to the backend.

:::note
An installation uses exactly **one bucket** (or one top-level directory on the filesystem), with the
same object-key layout on both storage providers, so you can move from filesystem to S3-compatible
storage without changing paths.
:::

## Configuration reference

The backend is configured with environment variables. The complete list, with defaults, is in
`backend/.env.example`.

### Server

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | HTTP port of the backend. |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed origins of the web application, comma-separated. |
| `LOG_LEVEL` | `info` | Log level (structured JSON logs). |
| `THROTTLE_TTL_S`, `THROTTLE_LIMIT` | `60`, `120` | Global per-IP rate limit: window in seconds and requests per window. |

### Database and storage

| Variable | Default | Purpose |
|---|---|---|
| `DATABASE_URL` | local PostgreSQL | Prisma connection string. |
| `STORAGE_PROVIDER` | `fs` | `fs` (filesystem) or `minio` (S3-compatible). |
| `STORAGE_PATH` | `./storage` | Root directory for the filesystem provider. |
| `STORAGE_BUCKET` | `digital-thread` | Bucket (or top-level directory) name. |
| `MAX_UPLOAD_BYTES` | 32 MB | Maximum size of a decoded upload. |
| `MINIO_ENDPOINT`, `MINIO_PORT`, `MINIO_ACCESS_KEY`, `MINIO_SECRET_KEY`, `MINIO_SECURE` | | S3-compatible endpoint and credentials. |

### Authentication

| Variable | Default | Purpose |
|---|---|---|
| `JWT_SECRET` | placeholder | Signing secret of the access tokens. **Set a long random value.** |
| `JWT_EXPIRES_IN` | `15m` | Access-token lifetime. |
| `REFRESH_TOKEN_EXPIRES_DAYS` | `7` | Refresh-token lifetime. |
| `OIDC_ISSUER_URL`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | unset | Enable single sign-on when issuer and client id are set. |
| `OIDC_REDIRECT_URI` | | Callback URL registered with the identity provider. |
| `OIDC_ROLE_CLAIM`, `OIDC_ROLE_MAPPING` | `roles`, built-in | Claim carrying group membership and its mapping to roles. |
| `OIDC_PARTNER_CLAIM` | `partner` | Claim carrying the partner name or id. |
| `OIDC_PROVIDER_LABEL` | | Label of the SSO button on the login page. |
| `FRONTEND_URL` | `http://localhost:5173` | Where to return after login and logout. |

### Secrets at rest

| Variable | Purpose |
|---|---|
| `VAULT_ADDR`, `VAULT_TOKEN`, `VAULT_SECRET_PATH` | Read the encryption key from a HashiCorp Vault KV v2 secret at start-up. |
| `SECRETS_KEY_HEX` | 256-bit key (64 hex characters) used when Vault is not configured. |

Without either, a key derived from `JWT_SECRET` is used and a warning is logged; that fallback is
meant for development only. See [Security](../../governance/security/).

### Events, notifications, retention, federation

| Variable | Default | Purpose |
|---|---|---|
| `EVENT_BROKER`, `REDIS_URL` | in-process | Set `EVENT_BROKER=redis` to share events across backend instances. |
| `SMTP_URL`, `SMTP_FROM` | unset | Fallback e-mail transport; a SUPERADMIN can also configure SMTP at runtime. |
| `RETENTION_ENABLED`, `RETENTION_SWEEP_MS` | `false`, 24 h | Enable the [retention](../../governance/audit-retention/#retention) sweep and its interval. |
| `AAS_SERVER_BASE_URL`, `AAS_REGISTRY_BASE_URL` | unset | AAS Part 2 server and registry used for federation. |
| `AAS_REGISTRY_SYNC_ENABLED`, `AAS_REGISTRY_SYNC_MS` | `false`, 10 min | Periodically import federated registry entries into the local catalog. |

## Observability

| Endpoint | Purpose |
|---|---|
| `GET /health` | Liveness: uptime and version. |
| `GET /readiness` | Readiness: checks the database connection, returns `503` when it is unavailable. |
| `GET /api/v1/metrics` | Prometheus text format: request counts and durations per route and status. |

Distributed tracing is enabled by setting `OTEL_EXPORTER_OTLP_ENDPOINT` (OTLP over HTTP) and, if
needed, `OTEL_SERVICE_NAME`. The OpenTelemetry SDK packages are optional and must be installed in the
backend image to use it.

## Database operations

- **Migrations.** The PostgreSQL schema is managed with versioned migrations, applied automatically by
  the container (`prisma migrate deploy`) or with `npm run db:migrate:deploy`.
- **Optional indexes.** GIN and trigram indexes on the JSON columns speed up searches on large
  installations (`npm run db:indexes:postgres`, requires `pg_trgm`).
- **Upgrades.** Back up the database (`pg_dump`), pull the new release and rebuild the backend
  container; the migrations run on boot. Installations created before the migration history are
  baselined automatically.

## Production checklist

- Replace every placeholder secret: `JWT_SECRET`, the encryption key (Vault or `SECRETS_KEY_HEX`),
  database and object-storage credentials.
- Remove or never load the demo seed data.
- Serve the frontend and the API over HTTPS only, and restrict `CORS_ORIGIN` to your domain.
- Use PostgreSQL and S3-compatible storage with versioning and backups.
- Set `EVENT_BROKER=redis` when running more than one backend instance.
- Decide on the retention policy before enabling `RETENTION_ENABLED`.
- Scrape `/api/v1/metrics` and probe `/readiness` from your monitoring.
