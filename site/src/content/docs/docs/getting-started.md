---
title: Quick start
description: Run Digital Thread locally with Docker Compose, or natively with PostgreSQL or SQLite.
---

Digital Thread is a monorepo with two applications:

| Component | Stack | Default port |
|---|---|---|
| Backend | NestJS 11 on Fastify, Prisma 6 | 3000 |
| Frontend | React 19, Vite, XYFlow, Zustand | 5173 |

You need **Node.js 20 or later** and, for the containerised setup, **Docker** with Compose.

## Option 1: Docker Compose (full stack)

The Compose file builds the backend and the frontend and starts PostgreSQL 16, MinIO (S3-compatible
object storage, with bucket versioning) and Redis 7 next to them.

```bash
git clone https://github.com/Engineering-Research-and-Development/digital-thread.git
cd digital-thread
docker compose up -d --build

# first run only: load the demo data and create the workflow version snapshots
docker compose exec backend npm run seed
docker compose exec backend npm run migrate:versions
```

The backend applies the database migrations (schema and append-only triggers) when it starts.

| URL | What |
|---|---|
| http://localhost:5173 | Web application |
| http://localhost:3000/docs | OpenAPI explorer of the internal API (JWT) |
| http://localhost:3000/docs/ext | OpenAPI explorer of the external API (API key) |
| http://localhost:9001 | MinIO console |

:::caution[Local evaluation only]
The secrets in `docker-compose.yml` (JWT secret, encryption key, database and MinIO credentials) and
the demo accounts created by the seed script are placeholders. Replace all of them before exposing an
installation to anyone else. See [Deployment and configuration](../architecture/deployment/).
:::

## Option 2: native, with PostgreSQL

PostgreSQL is the production database. Start one with Docker, then run the two applications:

```bash
docker compose up -d postgres

cd backend
npm install
cp .env.example .env
npm run db:migrate:deploy     # schema + append-only triggers
npm run seed
npm run migrate:versions
npm run start:dev
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Option 3: native, with no external services

For development you can replace PostgreSQL with SQLite and keep files on the local filesystem:

```bash
cd backend
npm install
cp .env.example .env
npm run db:use:sqlite         # switches the Prisma provider locally
npm run db:setup:sqlite       # creates the schema and the SQLite append-only triggers
npm run seed && npm run migrate:versions
npm run start:dev
```

`db:use:sqlite` changes files in your working tree; run `npm run db:use:postgres` before committing.
SQLite is supported for development only.

:::note
`migrate:versions` must run right after `seed` on a fresh database. The seed creates workflow
definitions; this step creates their versioned snapshots, without which iterations cannot start.
:::

## Demo accounts

The seed script creates demo partners and one account per role. The credentials are listed in the
repository README and are meant for local evaluation only.

## Next steps

- Read the [workflow model](../concepts/workflows/) to understand nodes, versions and iterations.
- Open the editor as an OWNER, draw a workflow and start an iteration.
- Log in as an OPERATOR of an assigned partner to claim and complete a task.
