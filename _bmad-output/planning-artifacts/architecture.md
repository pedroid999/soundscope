---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: "complete"
completedAt: "2026-02-14T19:03:12Z"
inputDocuments:
  - "_bmad-output/planning-artifacts/prd.md"
  - "_bmad-output/planning-artifacts/ux-design-specification.md"
  - "_bmad-output/planning-artifacts/product-brief-soundscope-2026-02-13.md"
  - "_bmad-output/planning-artifacts/prd-validation-report.md"
workflowType: "architecture"
project_name: "soundscope"
user_name: "Pedroid"
communication_language: "English"
document_output_language: "English"
user_skill_level: "intermediate"
date: "2026-02-14T18:54:26Z"
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
The project defines 32 functional requirements spanning 7 capability areas: identity/access, listening data foundation, monthly wrapped experience, snapshot/longitudinal comparison, insights/personalization, support/reliability operations, and platform growth. Architecturally, this implies clear bounded components for auth/session management, analytics aggregation, snapshot lifecycle, compare workflows, and recommendation-ready insight services, with explicit separation between MVP-critical flows and post-MVP extensions.

**Non-Functional Requirements:**
The architecture is strongly shaped by performance, reliability, security, scalability, accessibility, and integration constraints. Key drivers include cached API p95 below 300ms, high wrapped/token-refresh success thresholds, robust degradation under Spotify failures, strict user data isolation/security controls, and WCAG 2.1 AA-compatible interaction behavior. These NFRs require intentional design of caching, retry/backoff, observability, state recovery, and contract stability.

**Scale & Complexity:**
Overall complexity is medium-high due to third-party API dependency, reliability expectations, degraded-state UX obligations, and future extensibility toward recommendations/AI capabilities while preserving a lean MVP.

- Primary domain: full-stack web analytics product with external music API integration
- Complexity level: medium-high
- Estimated architectural components: 12

### Technical Constraints & Dependencies

Primary dependency is Spotify Web API for user-linked listening data and derived analytics, with OAuth lifecycle management as a core platform requirement. The system must tolerate rate limits, partial responses, refresh/token edge cases, and temporary upstream outages without breaking user trust. Compliance dependencies include Spotify policy boundaries, explicit consent/revocation behavior, and clear data retention/deletion handling. Additional constraints include mobile-first interaction performance, secure session handling, and stable read-oriented internal contracts for post-MVP consumers.

### Cross-Cutting Concerns Identified

- Authentication/session continuity and token lifecycle resilience
- Data freshness transparency and partial-data trust signaling
- Rate-limit handling, cache strategy, and retry/backoff controls
- Observability (request IDs, health checks, failure telemetry, support diagnostics)
- Accessibility and consistent state semantics across components (loading/partial/error/success)
- Contract versioning and backward compatibility for internal analytics outputs
- Privacy/security controls across all user-linked listening data paths

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application with split concerns:
- Frontend: Next.js App Router (mobile-first, data-dense UI)
- Backend API: Fastify service for Spotify integration, aggregation, and resilience logic

### Starter Options Considered

1. **Next.js create-next-app**
- Strong fit for UX decisions (App Router, Tailwind, TS, modern defaults).
- Maximum control for custom Spotify auth flow and custom analytics UI.
- Requires explicit backend service setup (which matches your PRD direction).

2. **Create T3 App**
- Solid full-stack default with batteries included.
- Faster initial setup for common app concerns.
- Less aligned with your explicit Fastify backend preference and custom API boundary.

3. **Next.js with Supabase template**
- Good for fast Supabase integration.
- Useful if Supabase auth is central.
- Lower fit here because primary auth flow is Spotify OAuth and custom token lifecycle logic.

4. **Fastify CLI scaffolding (backend companion)**
- Clean TypeScript backend scaffold with plugin/route structure.
- Good match for resilience, observability, and integration-heavy API needs.

### Selected Starter: Next.js App Router + Fastify API Companion

**Rationale for Selection:**
This best matches your existing architectural direction and UX constraints: fast mobile-first UI delivery, Tailwind/shadcn integration, and a dedicated Fastify backend for Spotify API reliability patterns and snapshot/report orchestration.

**Initialization Command:**

```bash
pnpm create next-app@latest soundscope-web --ts --eslint --tailwind --app --src-dir --import-alias "@/*"
npm install --global fastify-cli
fastify generate soundscope-api --lang=ts
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
TypeScript-first Node.js setup for both web and API surfaces.

**Styling Solution:**
Tailwind-ready Next.js frontend; shadcn/ui can be initialized immediately after scaffold.

**Build Tooling:**
Next.js production build pipeline for web; Fastify CLI scaffold with standard Node runtime scripts.

**Testing Framework:**
Next.js starter gives baseline lint/test hooks; Fastify scaffold includes test-ready structure for API routes/plugins.

**Code Organization:**
Next.js App Router conventions on frontend; Fastify plugin/routes separation on backend.

**Development Experience:**
Modern CLI scaffolding, hot reload workflows, and predictable project structure aligned to your selected UX/component strategy.

**Note:** Project initialization with these commands should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Runtime baseline: Node.js 24 LTS across services
- Frontend stack: Next.js 16 + React 19 + TypeScript 5.9
- API service baseline: Fastify v5.x (latest docs line v5.7.x)
- Database model: PostgreSQL (managed via Supabase)
- Auth model: Spotify OAuth 2.0 Authorization Code + PKCE with server-side token lifecycle
- API style: REST-first BFF pattern between frontend and backend
- Session/security baseline: httpOnly secure cookies + strict server-side token custody

**Important Decisions (Shape Architecture):**
- Validation approach: JSON Schema + AJV in Fastify, shared typed contracts to frontend
- Caching strategy: cache-first reads for wrapped/report endpoints, TTL + stale fallback
- Frontend data strategy: server-first rendering with client hydration for interactive compare flows
- State strategy: local UI state + request/cache layer for analytics queries
- Observability baseline: structured logs + request IDs + health checks + failure telemetry
- Deployment split: web frontend and API service deployed independently

**Deferred Decisions (Post-MVP):**
- Real-time push channels
- GraphQL layer
- Advanced event-driven pipelines for recommendation/AI features
- Multi-region active-active architecture

### Data Architecture

- **Primary store:** PostgreSQL (Supabase managed)
- **Modeling approach:** normalized core entities (`users`, `spotify_accounts`, `monthly_reports`, `snapshots`, `snapshot_metrics`, `audit_events`)
- **Validation strategy:** schema-first contracts at API boundary; strict server validation before persistence
- **Migrations:** SQL migration files with forward-only strategy and rollback scripts for critical changes
- **Caching:** two-tier approach
  - Tier 1: in-process short TTL cache for hot paths
  - Tier 2: external cache-ready design (Redis-compatible) for growth phase
- **Data freshness semantics:** every analytics payload includes freshness metadata and completeness flags

### Authentication & Security

- **Authentication:** Spotify OAuth Authorization Code + PKCE
- **Session pattern:** secure, httpOnly, sameSite cookies for app session; OAuth tokens never exposed to browser JS
- **Authorization:** per-user data partitioning with strict ownership checks on every read/write
- **Encryption:** TLS in transit; provider-managed encryption at rest + secrets in managed secret store
- **API security:** rate limiting, request size limits, CORS allowlist, scoped OAuth permissions
- **Recovery:** explicit reconnect flow for revoked/expired tokens with preserved user context

### API & Communication Patterns

- **API style:** REST JSON contracts
- **Boundary pattern:** Next.js web as experience layer; Fastify as integration/aggregation domain service
- **Error handling:** typed error envelope with stable error codes and actionable recovery hints
- **Rate limit strategy:** adaptive backoff + jitter for Spotify upstream; graceful fallback responses downstream
- **Internal communication:** synchronous HTTP for MVP; async job pattern only for heavy report regeneration
- **Documentation:** OpenAPI-generated reference from Fastify route schemas

### Frontend Architecture

- **Rendering strategy:** server-first for initial report load; client interactivity for compare, filters, and progressive disclosure
- **Component architecture:** shadcn primitives + SoundScope custom modules (reveal card, delta matrix, guidance module)
- **Routing:** App Router with clear split between public routes and authenticated product routes
- **State management:** lightweight local state + query/cache layer for remote analytics data
- **Performance controls:** route-level code splitting, skeleton-first loading, streaming/deferred sections where appropriate
- **Bundle strategy:** strict dependency hygiene, lazy-load non-critical analytics visualizations

### Infrastructure & Deployment

- **Hosting strategy:** independent deploy units
  - Web: Vercel (Next.js)
  - API: containerized Fastify service (Cloud Run-aligned from PRD direction)
- **CI/CD:** branch-based checks (lint, typecheck, tests, security scans) with gated production deploys
- **Environment config:** explicit env schema validation at startup per service
- **Monitoring/logging:** centralized structured logs, endpoint health probes, alerting on error-rate/SLO breaches
- **Scaling strategy:** horizontal API scaling + cache amplification before deeper service decomposition

### Decision Impact Analysis

**Implementation Sequence:**
1. Scaffold frontend and API repos/workspaces with agreed versions
2. Implement auth/session/token lifecycle and user ownership enforcement
3. Establish core data model + migration pipeline
4. Implement wrapped generation read path with caching and freshness semantics
5. Implement snapshot save/compare flows and typed API contracts
6. Add observability and degraded-state recovery mechanisms
7. Optimize performance and accessibility conformance

**Cross-Component Dependencies:**
- Auth/session decisions directly constrain API contracts, DB schema, and frontend route guards.
- Data freshness model affects API payloads, UI trust states, and caching policy.
- Caching/rate-limit strategy influences wrapped generation reliability and UX degraded flows.
- Deployment split requires strict contract discipline between web and API services.

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
12 areas where AI agents could make different choices and break compatibility

### Naming Patterns

**Database Naming Conventions:**
- Tables: `snake_case` plural (`users`, `monthly_reports`, `snapshot_metrics`)
- Columns: `snake_case` (`user_id`, `created_at`)
- PKs: `id` (UUID)
- FKs: `<entity>_id` (`user_id`, `report_id`)
- Indexes: `idx_<table>_<column_list>` (`idx_snapshots_user_id_created_at`)

**API Naming Conventions:**
- REST routes: plural nouns (`/api/v1/users`, `/api/v1/snapshots`)
- Path params: `:id` in server routes, `{id}` in docs examples
- Query params: `camelCase` on public API (`fromDate`, `toDate`, `includeEstimated`)
- Headers: standard names only where possible; custom headers prefixed `x-soundscope-`

**Code Naming Conventions:**
- Components: `PascalCase` (`PerceptionRevealCard.tsx`)
- TS files (non-component): `kebab-case` (`snapshot-service.ts`, `auth-middleware.ts`)
- Functions/variables: `camelCase`
- Constants/env keys: `UPPER_SNAKE_CASE`

### Structure Patterns

**Project Organization:**
- By feature + layer, not by technical type only
- Web app:
  - `src/app` routes
  - `src/features/<feature>`
  - `src/components/ui` (shadcn primitives)
  - `src/components/soundscope` (custom domain components)
  - `src/lib` shared client utilities
- API app:
  - `src/routes`
  - `src/services`
  - `src/repositories`
  - `src/plugins`
  - `src/schemas`
  - `src/utils`

**File Structure Patterns:**
- Tests co-located for unit (`*.test.ts[x]`), integration tests in `tests/integration`
- SQL migrations in `db/migrations`
- OpenAPI artifacts in `docs/api`
- Runtime config schema in `src/config/env.ts` per service

### Format Patterns

**API Response Formats:**
- Success envelope:
  - `{ "data": ..., "meta": { "requestId": "...", "freshness": "complete|partial|estimated" } }`
- Error envelope:
  - `{ "error": { "code": "TOKEN_EXPIRED", "message": "...", "retryable": true }, "meta": { "requestId": "..." } }`
- Never return mixed envelope styles across endpoints

**Data Exchange Formats:**
- JSON fields: `camelCase` externally
- DB fields: `snake_case` internally
- Date/time: ISO-8601 UTC strings only
- Booleans: strict JSON booleans
- Nullability: explicit `null` or field omission by schema contract, never ad hoc

### Communication Patterns

**Event System Patterns:**
- Domain event names: `domain.entity.action.v1` (`snapshot.saved.v1`, `report.generated.v1`)
- Event payload top-level: `{ eventId, occurredAt, actorId, payload }`
- Version suffix required for breaking evolution

**State Management Patterns:**
- Server state via query/cache layer
- UI state local to feature components
- No duplicate source-of-truth for the same remote entity
- Loading/error states represented with shared discriminated unions

### Process Patterns

**Error Handling Patterns:**
- API: map internal errors to stable public error codes
- UI: show actionable recovery paths (retry/reconnect/support) for all non-terminal errors
- Logging: structured JSON with `requestId`, `userId` (if available), `operation`, `errorCode`
- Never leak raw provider errors directly to UI

**Loading State Patterns:**
- Required states for async views: `idle | loading | success | partial | error`
- Skeletons must match final layout shape
- Partial-data views require explicit trust banner + available actions

### Enforcement Guidelines

**All AI Agents MUST:**
- Follow naming/format conventions exactly at every boundary
- Use shared schema contracts for request/response validation
- Implement standard state machine (`loading/success/partial/error`) for async UX

**Pattern Enforcement:**
- CI checks: lint, typecheck, schema tests, contract tests
- PR checklist includes "pattern compliance" section
- Violations logged in architecture decisions changelog before merge

### Pattern Examples

**Good Examples:**
- Route: `GET /api/v1/snapshots?fromDate=2026-01-01`
- DB column: `snapshot_metrics.delta_value`
- UI file: `src/features/snapshots/components/SnapshotCompareMatrix.tsx`
- Error payload: `{ error: { code: "SPOTIFY_RATE_LIMIT", retryable: true } }`

**Anti-Patterns:**
- Mixing `user_id` and `userId` in public API payloads
- Returning raw strings for errors on some routes and envelopes on others
- Using local component state as canonical source for server entities
- Inconsistent date formats (`timestamp` in one endpoint, ISO string in another)

## Project Structure & Boundaries

### Complete Project Directory Structure

```text
soundscope/
├── README.md
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── .gitignore
├── .editorconfig
├── .env.example
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── docs/
│   ├── architecture/
│   │   ├── adr/
│   │   └── api-boundaries.md
│   ├── api/
│   │   └── openapi.yaml
│   └── runbooks/
│       ├── auth-recovery.md
│       └── spotify-degraded-mode.md
├── packages/
│   ├── contracts/
│   │   ├── src/
│   │   │   ├── api/
│   │   │   ├── events/
│   │   │   └── schemas/
│   │   └── package.json
│   ├── config/
│   │   ├── eslint/
│   │   ├── typescript/
│   │   └── prettier/
│   ├── ui/
│   │   ├── src/
│   │   │   ├── primitives/
│   │   │   └── soundscope/
│   │   └── package.json
│   └── observability/
│       ├── src/
│       │   ├── logger.ts
│       │   ├── request-context.ts
│       │   └── metrics.ts
│       └── package.json
├── apps/
│   ├── web/
│   │   ├── package.json
│   │   ├── next.config.ts
│   │   ├── tailwind.config.ts
│   │   ├── postcss.config.mjs
│   │   ├── middleware.ts
│   │   ├── public/
│   │   │   └── assets/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── (public)/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── about/page.tsx
│   │   │   │   ├── (auth)/
│   │   │   │   │   ├── login/page.tsx
│   │   │   │   │   └── reconnect/page.tsx
│   │   │   │   ├── (product)/
│   │   │   │   │   ├── wrapped/page.tsx
│   │   │   │   │   ├── compare/page.tsx
│   │   │   │   │   ├── guidance/page.tsx
│   │   │   │   │   └── profile/page.tsx
│   │   │   │   ├── api/health/route.ts
│   │   │   │   ├── layout.tsx
│   │   │   │   └── globals.css
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── wrapped/
│   │   │   │   ├── snapshots/
│   │   │   │   ├── compare/
│   │   │   │   ├── guidance/
│   │   │   │   └── support/
│   │   │   ├── components/
│   │   │   │   ├── ui/
│   │   │   │   └── soundscope/
│   │   │   │       ├── PerceptionRevealCard.tsx
│   │   │   │       ├── SnapshotCompareMatrix.tsx
│   │   │   │       └── NextListenGuidance.tsx
│   │   │   ├── lib/
│   │   │   │   ├── api-client/
│   │   │   │   ├── query/
│   │   │   │   ├── auth/
│   │   │   │   └── formatters/
│   │   │   ├── state/
│   │   │   └── types/
│   │   └── tests/
│   │       ├── integration/
│   │       └── e2e/
│   └── api/
│       ├── package.json
│       ├── tsconfig.json
│       ├── fastify.config.ts
│       ├── src/
│       │   ├── server.ts
│       │   ├── app.ts
│       │   ├── config/
│       │   │   ├── env.ts
│       │   │   └── feature-flags.ts
│       │   ├── plugins/
│       │   │   ├── auth-cookie.ts
│       │   │   ├── db.ts
│       │   │   ├── cache.ts
│       │   │   ├── spotify-client.ts
│       │   │   └── request-id.ts
│       │   ├── routes/
│       │   │   ├── health/
│       │   │   ├── auth/
│       │   │   ├── wrapped/
│       │   │   ├── snapshots/
│       │   │   ├── compare/
│       │   │   ├── guidance/
│       │   │   └── support/
│       │   ├── schemas/
│       │   │   ├── request/
│       │   │   ├── response/
│       │   │   └── errors/
│       │   ├── services/
│       │   │   ├── auth/
│       │   │   ├── spotify/
│       │   │   ├── wrapped/
│       │   │   ├── snapshots/
│       │   │   ├── compare/
│       │   │   ├── guidance/
│       │   │   └── support/
│       │   ├── repositories/
│       │   │   ├── users-repository.ts
│       │   │   ├── spotify-accounts-repository.ts
│       │   │   ├── reports-repository.ts
│       │   │   ├── snapshots-repository.ts
│       │   │   └── audit-events-repository.ts
│       │   ├── mappers/
│       │   ├── errors/
│       │   └── utils/
│       ├── db/
│       │   ├── migrations/
│       │   └── seeds/
│       └── tests/
│           ├── unit/
│           ├── integration/
│           └── contract/
└── scripts/
    ├── bootstrap.sh
    ├── openapi-generate.sh
    └── check-pattern-compliance.sh
```

### Architectural Boundaries

**API Boundaries:**
- Public web consumes only `apps/api` endpoints (`/api/v1/*`).
- Spotify API access is isolated to `apps/api/src/services/spotify`.
- Auth/session boundary enforced in `plugins/auth-cookie.ts` + route guards.

**Component Boundaries:**
- `packages/ui/primitives`: reusable generic UI only.
- `apps/web/src/components/soundscope`: domain-specific UI.
- Feature state stays under `apps/web/src/features/<feature>`; no cross-feature direct mutation.

**Service Boundaries:**
- Route handlers orchestrate, services contain business logic, repositories handle persistence.
- No DB access from routes directly.
- No external API calls from repositories.

**Data Boundaries:**
- DB schema + migrations in `apps/api/db`.
- API response contracts come from `packages/contracts`.
- Freshness/completeness semantics centralized in API schema layer.

### Requirements to Structure Mapping

**Feature/FR Mapping:**
- Identity & Access (FR1-FR4): `apps/api/src/routes/auth`, `apps/api/src/services/auth`, `apps/web/src/features/auth`
- Listening Data + Wrapped (FR5-FR16): `apps/api/src/services/wrapped|spotify`, `apps/web/src/features/wrapped`
- Snapshots + Compare (FR17-FR20): `apps/api/src/routes/snapshots|compare`, `apps/web/src/features/snapshots|compare`
- Guidance/Personalization (FR21-FR25): `apps/api/src/services/guidance`, `apps/web/src/features/guidance`
- Support/Operations (FR26-FR29): `apps/api/src/routes/support|health`, `docs/runbooks`, `packages/observability`
- Platform Growth (FR30-FR32): `packages/contracts/events`, extension-friendly services and route versioning

**Cross-Cutting Concerns:**
- Auth/session: `apps/api/plugins/auth-cookie.ts`, `apps/web/middleware.ts`
- Rate limiting/backoff/cache: `apps/api/plugins/cache.ts`, `apps/api/services/spotify`
- Observability/request IDs: `packages/observability`, `apps/api/plugins/request-id.ts`
- Accessibility semantics in web component layer with shared UI tokens/patterns

### Integration Points

**Internal Communication:**
- `apps/web` -> HTTP -> `apps/api`
- `apps/api` -> repositories -> PostgreSQL
- `apps/api` -> Spotify client plugin/service

**External Integrations:**
- Spotify OAuth + Web API
- Supabase Postgres (managed DB)
- Hosting providers (web/API independently deployed)

**Data Flow:**
1. User action in web feature
2. Typed API call via `lib/api-client`
3. API route validation (AJV schemas)
4. Service orchestration + caching + Spotify fallback
5. Repository persistence/read
6. Contracted response envelope to web
7. UI renders `success|partial|error` state consistently

### File Organization Patterns

**Configuration Files:**
- Shared lint/TS/format in `packages/config`
- Service-specific env schema at `apps/*/src/config/env.ts`
- CI config in `.github/workflows`

**Source Organization:**
- Feature-first structure in web
- Layered route/service/repository in API
- Shared contracts/types moved to `packages/contracts`

**Test Organization:**
- Unit tests co-located or within service test folders
- Integration/contract tests in `apps/api/tests`
- E2E in `apps/web/tests/e2e`

**Asset Organization:**
- Public static assets in `apps/web/public/assets`
- Generated API docs in `docs/api`
- Operational docs in `docs/runbooks`

### Development Workflow Integration

**Development Server Structure:**
- Workspace dev command runs web + api concurrently
- Shared packages built/referenced through workspace tooling

**Build Process Structure:**
- Independent build artifacts per app
- Contract/schema checks run before app builds
- Pattern compliance checks in CI

**Deployment Structure:**
- Separate deploy pipelines for web and api
- Environment-specific config validation at startup
- Health probes gate progressive rollout

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
The selected technology stack is coherent and compatible: Next.js web layer, Fastify API layer, PostgreSQL persistence, and shared TypeScript contracts. Security, caching, and observability decisions align with this split architecture and do not introduce contradictory assumptions.

**Pattern Consistency:**
Implementation patterns (naming, format, communication, process) directly support the architectural decisions. API envelopes, schema-first validation, and standardized async states provide a consistent contract between web and API teams/agents.

**Structure Alignment:**
The monorepo structure supports the chosen boundaries and development workflow. Shared packages for contracts, config, UI, and observability align with the stated goal of preventing AI-agent divergence and ensuring consistent implementation.

### Requirements Coverage Validation ✅

**Epic/Feature Coverage:**
Core product capabilities (auth, wrapped insights, snapshots/compare, guidance, support/ops) are mapped to explicit route/service/repository and frontend feature boundaries. Growth capabilities are represented via extension-ready contract and service structure.

**Functional Requirements Coverage:**
All FR categories in the PRD are architecturally supported through:
- auth/session boundary patterns,
- analytics/wrapped generation services,
- snapshot persistence + compare modules,
- guidance/recommendation service boundaries,
- operational/support endpoints and observability integration.

**Non-Functional Requirements Coverage:**
Performance, reliability, security, accessibility, and scalability are addressed through:
- cache-first read strategy and bounded API/service layering,
- structured error/recovery patterns,
- strict session/token custody and data ownership checks,
- WCAG-aligned UI process patterns,
- deploy split and scale-ready infrastructure choices.

### Implementation Readiness Validation ✅

**Decision Completeness:**
Critical/important/deferred decisions are clearly categorized. Versions and major architectural trade-offs are documented, and implementation sequence is defined.

**Structure Completeness:**
Directory tree is concrete and implementation-oriented, with explicit locations for routes, schemas, services, repositories, migrations, contracts, and tests.

**Pattern Completeness:**
Conflict-prone areas are addressed with enforceable conventions and examples (good and anti-pattern). This is sufficient for consistent multi-agent implementation.

### Gap Analysis Results

**Critical Gaps:** None identified.

**Important Gaps:**
- Add an explicit API versioning/deprecation policy document under `docs/api/`.
- Add contract test ownership rule (which service/package owns each schema lifecycle).

**Nice-to-Have Gaps:**
- Add ADR templates and a lightweight architecture change process.
- Add explicit runbook for cache invalidation incidents.

### Validation Issues Addressed

No blocking issues required re-architecture. Existing decisions already resolve major conflict vectors (naming divergence, envelope mismatch, boundary leakage, inconsistent async/error handling).

### Architecture Completeness Checklist

**✅ Requirements Analysis**
- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped

**✅ Architectural Decisions**
- [x] Critical decisions documented with versions
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed

**✅ Implementation Patterns**
- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented

**✅ Project Structure**
- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High

**Key Strengths:**
- Clear web/API boundary with explicit contract discipline
- Strong anti-divergence rules for multi-agent development
- Full mapping from requirements to structure
- Practical resilience model for Spotify dependency risk

**Areas for Future Enhancement:**
- Formalize API lifecycle policy and contract ownership model
- Introduce ADR governance cadence once implementation begins

### Implementation Handoff

**AI Agent Guidelines:**
- Follow architectural decisions and versions as documented
- Apply naming/format/process patterns exactly
- Respect service/component/data boundaries
- Treat shared contracts as source-of-truth for integration

**First Implementation Priority:**
Run the starter initialization sequence:
```bash
pnpm create next-app@latest soundscope-web --ts --eslint --tailwind --app --src-dir --import-alias "@/*"
npm install --global fastify-cli
fastify generate soundscope-api --lang=ts
```
Then establish workspace wiring + shared contracts package before feature implementation.
