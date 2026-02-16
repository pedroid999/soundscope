# CLAUDE.md — SoundScope

## Quick Reference

```bash
# Install dependencies
pnpm install

# Run both web + API locally
pnpm dev                    # web on :3000, API on :4000

# Quality gates (run all before pushing)
pnpm check:ci               # lint + typecheck + test + contracts + security

# Individual checks
pnpm lint                   # ESLint across all packages
pnpm typecheck              # tsc --noEmit across all packages
pnpm test                   # vitest run across all packages
pnpm contracts              # typecheck + test on @soundscope/contracts

# Per-package commands
pnpm --filter @soundscope/api dev
pnpm --filter @soundscope/api test
pnpm --filter @soundscope/web dev
pnpm --filter @soundscope/web test
pnpm --filter @soundscope/contracts check

# Run a single test file
pnpm --filter @soundscope/api exec vitest run tests/health-route.test.ts
```

## Project Overview

SoundScope is a Spotify analytics web app. It uses a **contract-first, layered monorepo** architecture with a Next.js frontend and Fastify API backend.

## Monorepo Layout

```
apps/
  web/          — Next.js 16 + React 19 frontend (@soundscope/web)
  api/          — Fastify v5 backend (@soundscope/api)
packages/
  contracts/    — Shared JSON Schemas, types, and API contracts (@soundscope/contracts)
  config/       — Shared ESLint/TypeScript base configs (@soundscope/config)
```

Package manager: **pnpm 10.7** with workspace protocol (`workspace:*`).

## Tech Stack & Versions

- **Runtime:** Node.js >= 24
- **TypeScript:** 5.9 (strict mode, `noUncheckedIndexedAccess`)
- **Frontend:** Next.js 16, React 19, Tailwind CSS 4, Turbopack dev
- **Backend:** Fastify 5, Zod 4
- **Validation:** JSON Schema + AJV in contracts; Fastify route schema wiring
- **Testing:** Vitest 3
- **Linting:** ESLint 9 flat config with `@typescript-eslint`

## Environment Setup

Copy `.env.example` in each app before running:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Both apps validate env at startup and **fail fast** with explicit errors on missing/invalid config. Env schemas live at `apps/*/src/config/env.ts`.

## Architecture Rules

### Service Layering (API)

```
routes/       → orchestrate request handling, validate via schemas
services/     → business logic
repositories/ → persistence access
```

- **No DB access from routes** — always go through services/repositories.
- **No external API calls from repositories** — only services call external APIs.
- Schemas in `src/schemas/` define request/response validation.

### Contract-First Design

- Shared types and JSON Schemas live in `packages/contracts`.
- API and web both depend on `@soundscope/contracts` — it is the source of truth for data shapes.
- Changes to API response formats must start with a contract update.

### API Conventions

- REST routes use **plural nouns**: `/api/v1/users`, `/api/v1/snapshots`
- Query params: `camelCase` (`fromDate`, `toDate`)
- Custom headers prefixed: `x-soundscope-`
- **Success envelope:** `{ "data": ..., "meta": { "requestId": "...", "freshness": "complete|partial|estimated" } }`
- **Error envelope:** `{ "error": { "code": "TOKEN_EXPIRED", "message": "...", "retryable": true }, "meta": { "requestId": "..." } }`
- Error envelopes use stable error codes — never leak raw provider errors to the client.

### Frontend Organization

- Feature-first: `src/features/<feature>/`
- Shared UI primitives: `src/components/ui/`
- Domain components: `src/components/soundscope/`
- Utilities: `src/lib/`

### Naming Conventions

| Context            | Convention        | Example                              |
|--------------------|-------------------|--------------------------------------|
| DB tables          | `snake_case` plural | `monthly_reports`, `snapshot_metrics` |
| DB columns         | `snake_case`      | `user_id`, `created_at`              |
| API JSON fields    | `camelCase`       | `requestId`, `fromDate`              |
| React components   | `PascalCase`      | `PerceptionRevealCard.tsx`           |
| TS files (non-component) | `kebab-case` | `snapshot-service.ts`               |
| Functions/variables | `camelCase`      | `getSnapshots`                       |
| Constants/env      | `UPPER_SNAKE_CASE` | `SPOTIFY_CLIENT_ID`                 |

### Code Style

- ESLint enforces `consistent-type-imports` (`import type { ... }`).
- Unused vars must be prefixed with `_` (`_unused`).
- Tests co-located as `*.test.ts[x]`; integration tests in `tests/integration/`.
- Dates: ISO-8601 UTC strings only.

## Architecture Documentation

Detailed architecture decisions, PRD, and epics are in `_bmad-output/planning-artifacts/`:
- `architecture.md` — full architecture decision document
- `prd.md` — product requirements
- `epics.md` — epic/story breakdown

Implementation artifacts are in `_bmad-output/implementation-artifacts/`.

## CI

GitHub Actions runs `pnpm check:ci` on every PR and push to `main`. This runs: lint, typecheck, tests, contract checks, and security scan. Uses `--frozen-lockfile` — keep `pnpm-lock.yaml` committed and up to date.
