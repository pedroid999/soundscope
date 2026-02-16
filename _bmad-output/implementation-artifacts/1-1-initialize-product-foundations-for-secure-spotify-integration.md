# Story 1.1: Initialize Product Foundations for Secure Spotify Integration

Status: done
Story Key: 1-1-initialize-product-foundations-for-secure-spotify-integration
Epic: 1 - Account Connection and Trusted Data Foundation

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a product team,
I want the approved Next.js + Fastify starter architecture initialized with shared contracts and environment validation,
so that we can deliver secure Spotify-connected user value on a stable baseline.

## Acceptance Criteria

1. Given a new repository state, when initialization is performed, then the web app and API are scaffolded using the approved starter stack, and baseline workspace scripts run both services locally.
2. Given runtime configuration is required, when either service starts, then environment variables are schema-validated at startup, and startup fails with explicit errors for invalid or missing required config.

## Tasks / Subtasks

- [x] Initialize monorepo skeleton with workspace root files (`pnpm-workspace.yaml`, root `package.json`, shared scripts).
- [x] Scaffold frontend app with Next.js App Router and TypeScript.
- [x] Scaffold backend app with Fastify TypeScript template.
- [x] Add shared contracts/config package placeholders for schema-first API evolution.
- [x] Implement startup environment schema validation in both `apps/web` and `apps/api`.
- [x] Add baseline dev scripts to run web and API together.
- [x] Add baseline CI checks (lint, typecheck, tests, contract/schema checks).
- [x] Verify local run succeeds with valid env and fails with invalid env.
## Developer Context

### Story Intent and Business Value
- This story is the foundation for all Epic 1 stories; implementation quality here governs auth/session, Spotify integration, and analytics reliability work that follows.
- The objective is not feature delivery yet; it is establishing a correct, enforceable architecture baseline.

### Dependencies and Sequence
- This is Story `1.1`, so there is no prior story implementation to build from.
- Story `1.2+` depends on this structure, especially shared contracts, API boundaries, and env validation behavior.

### Non-Goals for This Story
- Do not implement full Spotify OAuth flows yet.
- Do not implement full analytics domain logic yet.
- Do not shortcut architecture boundaries to move faster.

### Risk Controls
- Prevent architecture drift by creating required directories and ownership boundaries early.
- Prevent hidden runtime failures by enforcing strict startup env validation with hard-fail behavior.
## Dev Agent Guardrails

### Technical Requirements
- Use `Node.js 24 LTS` runtime baseline across services.
- Use `Next.js 16 + React 19 + TypeScript 5.9` baseline for `apps/web`.
- Use `Fastify v5.x` baseline for `apps/api`.
- Keep REST-first BFF boundary: `apps/web` consumes `apps/api`; no direct DB access from web.
- Implement schema-first API foundation with JSON Schema + AJV and OpenAPI generation readiness.
- Add stable error-envelope conventions early so future routes do not diverge.
- Add startup env validation in each app (`apps/*/src/config/env.ts`) with explicit fail-fast behavior.

### Architecture Compliance
- Follow service layering from architecture:
  - route handlers orchestrate
  - services contain business logic
  - repositories own persistence
- Enforce boundary rules:
  - no DB access from routes
  - no external API calls from repositories
- Keep project structure compatible with documented target tree to reduce refactors in later stories.
- Preserve naming and contract conventions (`snake_case` DB, `camelCase` API payload fields).

### Architecture Compliance Checklist
- [ ] `apps/web` and `apps/api` exist as separate deployable units.
- [ ] API routes validate inputs/outputs with schemas (no ad hoc shape handling).
- [ ] Shared contracts package is wired for cross-app type reuse.
- [ ] Repo includes folders for routes/services/repositories/schemas/tests.
- [ ] No boundary violations introduced in bootstrap code.
### Library & Framework Requirements
- Frontend scaffold command:
  - `pnpm create next-app@latest soundscope-web --ts --eslint --tailwind --app --src-dir --import-alias "@/*"`
- Backend scaffold commands:
  - `npm install --global fastify-cli`
  - `fastify generate soundscope-api --lang=ts`
- Required version policy:
  - Node: `24 LTS`
  - Next.js: `16.x`
  - React: `19.x`
  - TypeScript: `5.9.x`
  - Fastify: `5.x`
- RSC/security guardrail:
  - Keep Next.js and React on current patched lines for the selected major versions before first production deployment.
- Upgrade guardrail:
  - Any deviation from architecture versions requires explicit ADR/update before merge.
### File Structure Requirements
- Workspace root (minimum):
  - `pnpm-workspace.yaml`
  - root `package.json`
  - `.github/workflows/ci.yml`
- Web app minimum:
  - `apps/web/src/app/`
  - `apps/web/src/features/`
  - `apps/web/src/components/ui/`
  - `apps/web/src/lib/`
  - `apps/web/tests/`
- API app minimum:
  - `apps/api/src/routes/`
  - `apps/api/src/services/`
  - `apps/api/src/repositories/`
  - `apps/api/src/schemas/`
  - `apps/api/src/config/env.ts`
  - `apps/api/tests/`
- Shared package minimum:
  - `packages/contracts/` for shared API contracts and schemas.
  - `packages/config/` for lint/ts/prettier base config.
### Testing Requirements
- Baseline must include runnable commands for:
  - lint
  - typecheck
  - unit/integration test execution
- Required bootstrap validations:
  - With valid env: web and API boot successfully.
  - With invalid/missing env: boot fails with explicit schema error output.
- CI gate baseline:
  - lint + typecheck + tests + schema/contract checks + security checks must run before merge.
- Initial implementation validation checklist:
  - [ ] `pnpm` workspace install succeeds.
  - [ ] `pnpm dev` (or equivalent) can run web+api concurrently.
  - [ ] Environment schema failures are deterministic and actionable.
### Latest Technical Information (Captured During Workflow)
- Next.js 16 guardrail: ensure Node runtime satisfies current minimum requirement for this major line.
- Fastify v5 guardrail: Node 20+ minimum required; Node 24 baseline is compatible.
- React/Next RSC security guardrail: do not pin stale patch versions; use currently patched release lines before implementation begins.
- TypeScript 5.9 guardrail: watch for stricter inference/typing behavior changes when scaffolding strict configs.
- Build tooling note: Turbopack is default in current Next.js 16 workflows; align local scripts and CI expectations accordingly.
### Project Context Reference
- No `project-context.md` file was discovered in this repository at workflow time.
- Context was derived from planning artifacts:
  - `_bmad-output/planning-artifacts/epics.md`
  - `_bmad-output/planning-artifacts/prd.md`
  - `_bmad-output/planning-artifacts/architecture.md`
  - `_bmad-output/planning-artifacts/ux-design-specification.md`
## Dev Notes
- This story is foundation-only. Keep changes focused on scaffold, boundaries, contracts, and environment validation.
- Do not implement OAuth business logic beyond bootstrap placeholders.
- Keep naming, file ownership, and route/service/repository layering consistent from day one.

### Project Structure Notes
- Required target split is `apps/web` + `apps/api` with workspace-level shared packages.
- The current repository does not yet contain that structure; this story creates it.

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story-11-Initialize-Product-Foundations-for-Secure-Spotify-Integration]
- [Source: _bmad-output/planning-artifacts/epics.md#Additional-Requirements]
- [Source: _bmad-output/planning-artifacts/architecture.md#Starter-Template-Evaluation]
- [Source: _bmad-output/planning-artifacts/architecture.md#Core-Architectural-Decisions]
- [Source: _bmad-output/planning-artifacts/architecture.md#Project-Structure--Boundaries]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#Responsive-Design--Accessibility]

## Dev Agent Record

### Agent Model Used
GPT-5 Codex

### Debug Log References
- `_bmad-output/implementation-artifacts/sprint-status.yaml`
- `_bmad-output/planning-artifacts/epics.md`
- `_bmad-output/planning-artifacts/architecture.md`
- `_bmad-output/planning-artifacts/prd.md`
- `_bmad-output/planning-artifacts/ux-design-specification.md`
- `pnpm install`
- `pnpm run check:ci`
- `pnpm dev` (valid env smoke: web + api)
- `pnpm --filter @soundscope/api exec tsx src/server.ts` (valid and invalid env startup)
- `pnpm --filter @soundscope/web exec next dev --port 3010` (valid env startup)
- `pnpm --filter @soundscope/web exec next dev --port 3011` (invalid env startup)

### Completion Notes List
- Implemented pnpm monorepo foundation with `apps/web`, `apps/api`, and shared `packages/contracts` + `packages/config` placeholders.
- Added schema-first API baseline: shared JSON Schemas, Fastify route schema wiring, API service/repository layering, and stable error envelope handling.
- Implemented strict startup env validation (`apps/web/src/config/env.ts`, `apps/api/src/config/env.ts`) with explicit fail-fast errors.
- Added baseline quality gates and CI workflow: lint, typecheck, tests, contracts/schema checks, and security check script.
- Added unit/integration tests for env validation and health route behavior plus schema compilation tests in shared contracts.
- Applied code-review auto-fixes for startup/runtime reliability, CI lockfile integrity, and story documentation traceability.
- Verified startup behavior:
  - Valid env: `pnpm dev` served web + api successfully and returned `/health` 200 payload.
  - Invalid env: web and api startup both fail immediately with explicit env validation errors.

### File List
- `.gitignore`
- `.github/workflows/ci.yml`
- `.npmrc`
- `pnpm-workspace.yaml`
- `pnpm-lock.yaml`
- `package.json`
- `tsconfig.base.json`
- `eslint.config.mjs`
- `scripts/security-check.mjs`
- `apps/web/.env.example`
- `apps/web/next.config.ts`
- `apps/web/package.json`
- `apps/web/src/app/globals.css`
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/components/ui/.gitkeep`
- `apps/web/src/config/env.ts`
- `apps/web/src/features/.gitkeep`
- `apps/web/src/lib/startup.ts`
- `apps/web/tests/env.test.ts`
- `apps/web/tsconfig.json`
- `apps/web/vitest.config.ts`
- `apps/web/scripts/validate-env.mjs`
- `apps/api/.env.example`
- `apps/api/package.json`
- `apps/api/src/app.ts`
- `apps/api/src/config/env.ts`
- `apps/api/src/repositories/health-repository.ts`
- `apps/api/src/routes/health.ts`
- `apps/api/src/schemas/error-envelope.ts`
- `apps/api/src/schemas/index.ts`
- `apps/api/src/server.ts`
- `apps/api/src/services/health-service.ts`
- `apps/api/tests/env.test.ts`
- `apps/api/tests/health-route.test.ts`
- `apps/api/tsconfig.json`
- `apps/api/tsconfig.build.json`
- `apps/api/vitest.config.ts`
- `packages/contracts/package.json`
- `packages/contracts/src/index.ts`
- `packages/contracts/src/schemas/error-envelope.ts`
- `packages/contracts/src/schemas/health.ts`
- `packages/contracts/src/schemas/index.ts`
- `packages/contracts/tests/schemas.test.ts`
- `packages/contracts/tsconfig.json`
- `packages/contracts/tsconfig.build.json`
- `packages/contracts/vitest.config.ts`
- `packages/config/package.json`
- `packages/config/index.ts`
- `packages/config/eslint/base.mjs`
- `packages/config/tsconfig/base.json`
- `packages/config/tsconfig.json`
- `_bmad-output/implementation-artifacts/.sprint-status-step2-structure.yaml`
- `_bmad-output/implementation-artifacts/.sprint-status-step3-detected.yaml`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`
- `_bmad-output/implementation-artifacts/1-1-initialize-product-foundations-for-secure-spotify-integration.md`
- `_bmad-output/planning-artifacts/architecture.md`
- `_bmad-output/planning-artifacts/epics.md`
- `_bmad-output/planning-artifacts/implementation-readiness-report-2026-02-14.md`
- `_bmad-output/planning-artifacts/prd-validation-report.md`
- `_bmad-output/planning-artifacts/prd.md`
- `_bmad-output/planning-artifacts/product-brief-soundscope-2026-02-13.md`
- `_bmad-output/planning-artifacts/ux-design-directions.html`
- `_bmad-output/planning-artifacts/ux-design-specification.md`
- `_bmad-output/workflow-status.yaml`

## Change Log
- 2026-02-15: Completed Story 1.1 foundation implementation, added monorepo scaffolding, env fail-fast validation, schema-first contracts baseline, CI quality gates, and passing test coverage for bootstrap behaviors.
- 2026-02-15: Senior code review auto-fixes applied for API production start/runtime packaging, strict web startup pre-validation, CI frozen lockfile enforcement, and file-list/documentation reconciliation.

## Senior Developer Review (AI)

### Review Date
2026-02-15

### Outcome
Approve

### Summary
- Verified story acceptance criteria against implementation and test evidence.
- Fixed HIGH findings: API start script/runtime module resolution, strict web startup fail-fast behavior, and story file claim mismatch.
- Fixed MEDIUM findings: CI lockfile hardening and git-vs-story file list completeness.
- Re-ran quality gates and startup checks after fixes.

### Action Items
- [x] [HIGH] Fix API production start path/build packaging mismatch.
- [x] [HIGH] Fix contracts runtime exports for Node execution of built API.
- [x] [HIGH] Enforce strict web env startup pre-validation before Next boot.
- [x] [HIGH] Correct false file claim in story File List.
- [x] [MEDIUM] Enforce frozen lockfile in CI install step.
- [x] [MEDIUM] Reconcile story File List with git-visible changed files.

## Story Completion Status
- Story implementation and senior review are complete.
- Ready for downstream planning/release flow.
