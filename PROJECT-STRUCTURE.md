# Project Structure

```
.
+- apps/
¦  +- backend/
¦  ¦  +- src/
¦  ¦  ¦  +- auth/                 # Firebase Admin wrapper + guard stub
¦  ¦  ¦  +- db/                   # Drizzle db module + schema
¦  ¦  ¦  +- payroll/              # Payroll routes + service + engine
¦  ¦  +- scripts/                 # Seed script
¦  ¦  +- drizzle.config.ts
¦  ¦  +- Dockerfile
¦  ¦  +- nest-cli.json
¦  ¦  +- package.json
¦  ¦  +- tsconfig.json
¦  ¦  +- tsconfig.build.json
¦  +- frontend/
¦     +- app/
¦     ¦  +- api/backend/[...path]/ # Proxy to backend for client fetches
¦     ¦  +- demo/                 # Demo dashboard (auth-gated)
¦     ¦  +- health/               # Health page
¦     ¦  +- login/                # Email/password login
¦     ¦  +- layout.tsx            # Root layout + nav
¦     ¦  +- page.tsx              # / -> /login redirect
¦     +- src/
¦     ¦  +- components/           # UI components + auth gate
¦     ¦  +- lib/                  # API + Firebase client
¦     +- public/
¦     +- Dockerfile
¦     +- next.config.mjs
¦     +- package.json
¦     +- postcss.config.js
¦     +- tailwind.config.ts
¦     +- tsconfig.json
+- artefacts/                     # Local service account JSONs (gitignored)
+- .env                           # Local env (gitignored)
+- docker-compose.yml
+- README.md
+- CHANGELOG.md
+- PROJECT-STRUCTURE.md
```
