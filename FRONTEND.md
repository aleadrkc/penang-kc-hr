# FRONTEND – Next.js + Tailwind

Goal: Next.js (App Router) + TypeScript + Tailwind UI that talks to the NestJS backend.

## Location

- `apps/frontend`

## Stack

- Next.js 14+ (App Router, `app/` directory)
- React 18
- TypeScript
- Tailwind CSS

## Structure

- `apps/frontend/app/layout.tsx` – root layout
- `apps/frontend/app/page.tsx` – landing page (health check)
- `apps/frontend/app/demo/page.tsx` – demo dashboard (calls `/demo/info` and `/demo/payroll`)
- `apps/frontend/src/lib/api.ts` – small helper to call backend
- `apps/frontend/src/components/*` – layout and basic UI components

## Env

- `FRONTEND_PORT=3000`
- `NEXT_PUBLIC_API_URL=http://backend:3001`

## Minimum behaviour

- `/` shows:
  - Backend health message from `GET {NEXT_PUBLIC_API_URL}/`
- `/demo` shows:
  - Group, company, user, employee from `GET /demo/info`
  - A button **"Run Demo Payroll"** that calls `GET /demo/payroll` and shows basic payroll result in a table.