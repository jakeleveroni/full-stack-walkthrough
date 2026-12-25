# Full Stack Walkthrough

A small full-stack Bun example: a React + Tailwind frontend in `app/` backed by a Hono API in `server/` and PostgreSQL.

## Project layout

| Path | Description |
| --- | --- |
| `app/` | Bun + React + Tailwind frontend (port `3000`) and Docker setup |
| `server/` | Hono API server (port `3001`) using `Bun.SQL` for PostgreSQL |
| `app/database/` | SQL schema used to initialize the local Postgres container |

## Prerequisites

- [Bun](https://bun.sh) 1.2+
- Docker (optional, for the Postgres container)

## Running locally

### 1. Start PostgreSQL

Using the provided Docker Compose setup:

```sh
cd app
docker compose up -d fs-bun-postgres
```

The database is exposed on `localhost:1338` with the schema in `app/database/schema.sql` applied on first boot.

If you prefer a local Postgres install, create a database and apply the schema manually:

```sh
psql postgres://postgres:password@localhost:1338/postgres -f app/database/schema.sql
```

### 2. Start the API server

```sh
cd server
bun install
NODE_ENV=development bun run dev
```

The API listens on `http://localhost:3001`:

- `GET /api/users` — list users
- `POST /api/users` — create a user from `{ "name": "...", "email": "..." }`

Set `DATABASE_URL` to override the default connection string
(`postgres://postgres:password@localhost:1338/postgres`).

### 3. Start the frontend

```sh
cd app
bun install
bun run dev
```

Open `http://localhost:3000`.

## Production / Docker

The frontend can be built and run with Docker:

```sh
cd app
bun run build
docker compose up --build
```

The bundled app is served on port `4040`.
