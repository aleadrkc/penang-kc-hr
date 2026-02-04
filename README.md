# Penang KC HR Monorepo

Minimal HR/payroll demo with a NestJS backend (Drizzle + Postgres + Firebase Admin-ready) and a Next.js frontend (App Router + Tailwind + Firebase email/password login).

## Prerequisites

- Docker Desktop

## Quick start (Docker)

1. Update `.env` in the repo root with your Firebase Admin service account values and Firebase Web config.
2. Build and start all services:

```
docker-compose --env-file .env up --build
```

3. Push schema and seed demo data:

```
docker-compose exec backend npm run db:push
docker-compose exec backend npm run db:seed
```

`db:push` is required the first time (and any time the schema changes). If the schema is already up to date, you can skip it and run just `db:seed`.

## URLs

- Frontend login: http://localhost:3000/login
- Demo dashboard (requires login): http://localhost:3000/demo
- Health page: http://localhost:3000/health
- Backend health: http://localhost:3001/

## Authentication

The frontend uses Firebase email/password authentication. Create a user in the Firebase Console (Authentication -> Users), then sign in at `/login`.

## Environment variables

Backend (Admin SDK):

```
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

Frontend (Web config):

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...   # optional
```

Other required vars (already in `.env`):

```
POSTGRES_USER=hruser
POSTGRES_PASSWORD=hrpass
POSTGRES_DB=hrdb
POSTGRES_HOST=db
POSTGRES_PORT=5432
DATABASE_URL=postgres://hruser:hrpass@db:5432/hrdb

BACKEND_PORT=3001
FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://backend:3001
```

## Useful commands

- Rebuild containers after code or env changes:

```
docker-compose --env-file .env up --build
```

- Rerun seed:

```
docker-compose exec backend npm run db:seed
```

- Reset database (destructive) and reseed:

```
docker-compose exec db psql -U $POSTGRES_USER -d $POSTGRES_DB -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
docker-compose exec backend npm run db:push
docker-compose exec backend npm run db:seed
```

- Reset demo data only (truncate tables) and reseed:

```
docker-compose exec db psql -U $POSTGRES_USER -d $POSTGRES_DB -c "TRUNCATE TABLE payroll_lines, payroll_runs, employee_statutory_profiles, employment_details, employees, user_companies, user_groups, users, companies, groups RESTART IDENTITY CASCADE;"
docker-compose exec backend npm run db:seed
```

## Notes

- `/demo` is protected by a client-side auth gate and will redirect to `/login` if not signed in.
- Keep `.env` and service account JSON files out of version control.
