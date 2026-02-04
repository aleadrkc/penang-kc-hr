# DOCKER – One-Click Start

Goal: From repo root, be able to run:

```bash
docker-compose --env-file .env up --build
```

and get:
- db (Postgres)
- backend (NestJS)
- frontend (Next.js)
running together.

## Files

- `.env` (root)
- `docker-compose.yml` (root)
- `apps/backend/Dockerfile`
- `apps/frontend/Dockerfile`

## .env (example)

```env
POSTGRES_USER=hruser
POSTGRES_PASSWORD=hrpass
POSTGRES_DB=hrdb
POSTGRES_HOST=db
POSTGRES_PORT=5432
DATABASE_URL=postgres://hruser:hrpass@db:5432/hrdb

BACKEND_PORT=3001
NODE_ENV=development

FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://backend:3001

FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## docker-compose.yml (high-level)

- `db`:
  - image: `postgres:16-alpine`
  - env_file: `.env`
  - exposes port `${POSTGRES_PORT}`
- `backend`:
  - build: `./apps/backend`
  - env_file: `.env`
  - depends_on: `db`
  - maps `${BACKEND_PORT}` → container 3001
- `frontend`:
  - build: `./apps/frontend`
  - env_file: `.env`
  - depends_on: `backend`
  - maps `${FRONTEND_PORT}` → container 3000

Backend and frontend `Dockerfile`s run `npm install` and start dev servers.