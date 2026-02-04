# BACKEND – NestJS + Drizzle ORM + Firebase Auth

Goal: NestJS API that serves HR/payroll endpoints, using Drizzle ORM for PostgreSQL
and Firebase Admin to verify ID tokens (future).

## Location

- `apps/backend`

## Stack

- NestJS (TypeScript)
- Drizzle ORM + `drizzle-kit`
- PostgreSQL (or YugabyteDB, Postgres-compatible)
- Firebase Admin SDK (for auth, can be wired later)
- Docker

## Modules (v0)

- `AppModule`
  - imports `DbModule`, `PayrollModule`, `AuthModule`
- `DbModule`
  - creates Drizzle DB instance using `DATABASE_URL`
- `AuthModule`
  - wraps Firebase Admin, provides guard (can be stubbed for v0)
- `PayrollModule`
  - `PayrollController`:
    - `GET /` – health
    - `GET /demo/info`
    - `GET /demo/payroll`
    - `POST /payroll/runs`
    - `POST /payroll/runs/:id/calculate`
    - `GET /payroll/runs/:id/lines`
  - `PayrollService`
  - `MalaysiaPayrollEngine`

## Env

- `BACKEND_PORT=3001`
- `DATABASE_URL=postgres://hruser:hrpass@db:5432/hrdb`
- Firebase (placeholder for later):
  - `FIREBASE_PROJECT_ID`
  - `FIREBASE_CLIENT_EMAIL`
  - `FIREBASE_PRIVATE_KEY`

## Minimal behaviour

- `GET /` returns JSON status and message.
- `GET /demo/info` returns seeded group, company, user, employee.
- `GET /demo/payroll`:
  - creates a payroll run for the demo company
  - uses MalaysiaPayrollEngine to calculate payroll lines
  - returns run id + lines.