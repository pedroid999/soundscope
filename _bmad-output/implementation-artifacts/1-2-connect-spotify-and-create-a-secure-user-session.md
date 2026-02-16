# Story 1.2: Connect Spotify and Create a Secure User Session

Status: done
Story Key: 1-2-connect-spotify-and-create-a-secure-user-session
Epic: 1 - Account Connection and Trusted Data Foundation

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a listener,
I want to connect my Spotify account,
so that SoundScope can access my authorized listening data.

## Acceptance Criteria

1. Given an unauthenticated user on the connect flow, when they approve Spotify authorization, then the system completes OAuth Authorization Code + PKCE successfully and stores tokens only on the server side.
2. Given successful authorization, when session is established, then the app sets secure `httpOnly` cookie-based session state and user is redirected to the authenticated product entry point.

## Tasks / Subtasks

- [x] Add new env variables for OAuth config (AC: #1, #2)
  - [x] Add `SPOTIFY_REDIRECT_URI`, `SESSION_SECRET` to API env schema (`apps/api/src/config/env.ts`)
  - [x] Add `NEXT_PUBLIC_API_BASE_URL` already exists; verify web env supports auth redirect
  - [x] Update `.env.example` files in both apps
- [x] Create shared auth contracts in `packages/contracts` (AC: #1, #2)
  - [x] Add auth-related JSON Schemas and types (session user, auth error codes)
  - [x] Export from contracts index
- [x] Implement Spotify OAuth service layer (AC: #1)
  - [x] Create `apps/api/src/services/auth/spotify-oauth-service.ts` — PKCE code_verifier/challenge generation, authorization URL builder, token exchange, token refresh
  - [x] Create `apps/api/src/services/auth/session-service.ts` — session creation, validation, destruction
- [x] Implement auth repository for token persistence (AC: #1)
  - [x] Create `apps/api/src/repositories/auth-repository.ts` — in-memory token store (MVP placeholder for DB)
  - [x] Store: user_id, access_token (encrypted), refresh_token (encrypted), expires_at, spotify_profile
- [x] Register Fastify auth plugins (AC: #2)
  - [x] Install and register `@fastify/cookie` (v11+) with signed cookie support
  - [x] Create `apps/api/src/plugins/auth-cookie.ts` — cookie config (httpOnly, secure, sameSite=lax, path=/)
- [x] Create auth API routes (AC: #1, #2)
  - [x] `GET /api/v1/auth/login` — generates PKCE challenge, stores verifier server-side, redirects to Spotify authorize URL
  - [x] `GET /api/v1/auth/callback` — handles Spotify redirect, exchanges code for tokens, creates session, sets cookie, redirects to web app
  - [x] `POST /api/v1/auth/logout` — clears session cookie and server-side token data
  - [x] `GET /api/v1/auth/me` — returns current session user info (or 401)
- [x] Create auth route guard hook (AC: #2)
  - [x] Implement `onRequest` hook for protected routes that validates session cookie
  - [x] Return standard error envelope with `UNAUTHORIZED` code on invalid session
- [x] Add web-side auth integration (AC: #2)
  - [x] Create login page/button that redirects to `GET /api/v1/auth/login`
  - [x] Handle callback redirect and authenticated entry point
  - [x] Add Next.js middleware for auth route protection (redirect unauthenticated to login)
- [x] Write tests (AC: #1, #2)
  - [x] Unit tests for PKCE generation and token exchange logic
  - [x] Integration tests for auth routes (login redirect, callback flow, logout, /me)
  - [x] Test session cookie properties (httpOnly, secure, sameSite)
  - [x] Test auth guard returns 401 for unauthenticated requests
  - [x] Test error envelope compliance for auth failures

## Developer Context

### Story Intent and Business Value
- This story establishes the foundational authentication flow that all subsequent stories depend on. Without Spotify OAuth, no user-specific listening data can be accessed.
- The session mechanism created here is reused by every authenticated API call in Epic 1-6.
- Security is critical: tokens must NEVER be exposed to browser JavaScript; session cookies must be httpOnly + secure.

### Dependencies and Sequence
- Depends on Story 1.1 (done): monorepo scaffold, env validation, health route, error envelopes, contracts package.
- Story 1.3 (token refresh) and 1.4 (disconnect/reconnect) build directly on the auth service and session mechanism created here.
- The auth repository uses an in-memory store for MVP; Story 1.5+ will need database persistence.

### Non-Goals for This Story
- Do NOT implement token refresh logic (that is Story 1.3).
- Do NOT implement disconnect/reconnect flow (that is Story 1.4).
- Do NOT implement database persistence — use an in-memory store as a placeholder.
- Do NOT implement the full Spotify data retrieval pipeline (that is Story 1.5).
- Do NOT build full UI chrome/navigation — minimal login/callback handling only.

### Risk Controls
- Validate that PKCE code_verifier is generated server-side and never sent to the browser.
- Validate that access/refresh tokens are stored only in server memory, never in cookies or response bodies.
- Validate session cookies have httpOnly=true, secure=true (or auto), sameSite=lax.
- Log auth failures as structured events for future audit trail (NFR7).

## Dev Agent Guardrails

### Technical Requirements
- Use Spotify OAuth 2.0 Authorization Code with PKCE flow exclusively.
- Authorization endpoint: `https://accounts.spotify.com/authorize`
- Token endpoint: `https://accounts.spotify.com/api/token`
- PKCE: generate `code_verifier` (43-128 random chars), derive `code_challenge` via SHA-256 + base64url encoding, use `code_challenge_method=S256`.
- Token exchange POST body: `grant_type=authorization_code`, `code`, `redirect_uri`, `client_id`, `code_verifier` (application/x-www-form-urlencoded).
- Token refresh POST body: `grant_type=refresh_token`, `refresh_token`, `client_id`.
- Access tokens expire in 1 hour. Store `expires_at` timestamp alongside token.
- Be prepared for refresh token rotation: Spotify may return a new `refresh_token` on refresh — always update stored value.
- Required Spotify scopes for MVP: `user-top-read`, `user-read-recently-played`.
- Do NOT request `user-read-email` or `user-read-private` unless needed for display name (keep scopes minimal).

### Architecture Compliance
- Follow the route → service → repository layering from Story 1.1:
  - Routes in `src/routes/auth/` — orchestrate, validate via schemas
  - Services in `src/services/auth/` — business logic (OAuth, session)
  - Repository in `src/repositories/` — token/session persistence
- No direct external API calls from routes — all Spotify HTTP calls go through the service layer.
- No DB access from routes — all persistence through repositories.
- Use established error envelope pattern from `@soundscope/contracts` for all auth error responses.
- Register new JSON Schemas via `app.addSchema()` in `app.ts` following the health route pattern.
- Auth plugin should be a Fastify plugin registered in `app.ts`.

### Architecture Compliance Checklist
- [ ] Auth routes are in `apps/api/src/routes/auth/` directory
- [ ] Auth services are in `apps/api/src/services/auth/` directory
- [ ] Token storage is in `apps/api/src/repositories/auth-repository.ts`
- [ ] PKCE verifier is generated and stored server-side only
- [ ] Access/refresh tokens never appear in HTTP responses to the browser
- [ ] Session cookie is httpOnly, secure, sameSite=lax
- [ ] All auth error responses use the standard error envelope
- [ ] New schemas are registered in app.ts and exported from contracts
- [ ] No boundary violations (no direct Spotify calls from routes, no DB from routes)

### Library & Framework Requirements
- **@fastify/cookie** `^11.x` — cookie parsing and setting for Fastify v5
  - `setCookie(name, value, { httpOnly: true, secure: 'auto', sameSite: 'lax', path: '/', maxAge: ... })`
  - Register via `app.register(fastifyCookie, { secret: env.SESSION_SECRET })` for signed cookies
- **@fastify/secure-session** — EVALUATE but likely NOT needed for MVP. A simpler approach: use a signed cookie containing only a session ID, with all sensitive data (tokens) stored server-side in the auth repository.
- **Native Node.js `crypto`** — for PKCE code_verifier generation (`crypto.randomBytes`) and SHA-256 hashing (`crypto.createHash`). No external crypto library needed.
- **Native `fetch`** (Node 24) — for Spotify API HTTP calls. No need for `axios` or `node-fetch`.
- Do NOT install unnecessary auth libraries (passport, etc.) — implement OAuth PKCE directly, it is straightforward.
- Fastify v5 requires full JSON Schema (no `jsonShortHand`) — ensure all route schemas include `type` property.

### File Structure Requirements
- New files to create:
  - `apps/api/src/routes/auth/index.ts` — route registration
  - `apps/api/src/routes/auth/login.ts` — login endpoint
  - `apps/api/src/routes/auth/callback.ts` — OAuth callback endpoint
  - `apps/api/src/routes/auth/logout.ts` — logout endpoint
  - `apps/api/src/routes/auth/me.ts` — session info endpoint
  - `apps/api/src/services/auth/spotify-oauth-service.ts` — PKCE + token exchange
  - `apps/api/src/services/auth/session-service.ts` — session lifecycle
  - `apps/api/src/repositories/auth-repository.ts` — in-memory token/session store
  - `apps/api/src/plugins/auth-cookie.ts` — Fastify cookie plugin config
  - `packages/contracts/src/schemas/auth.ts` — auth-related schemas/types
  - `apps/api/tests/auth-routes.test.ts` — integration tests
  - `apps/api/tests/spotify-oauth-service.test.ts` — unit tests
  - `apps/web/src/app/(auth)/login/page.tsx` — login page (minimal)
- Files to modify:
  - `apps/api/src/app.ts` — register cookie plugin, auth routes, auth schemas
  - `apps/api/src/config/env.ts` — add `SPOTIFY_REDIRECT_URI`, `SESSION_SECRET`
  - `apps/api/.env.example` — add new env vars
  - `packages/contracts/src/schemas/index.ts` — export auth schemas
  - `packages/contracts/src/index.ts` — if not already re-exporting

### Testing Requirements
- All tests use Vitest (already configured in Story 1.1).
- Unit tests for:
  - PKCE code_verifier generation (length, charset)
  - PKCE code_challenge derivation (SHA-256 + base64url)
  - Token exchange request construction
  - Session creation and validation logic
- Integration tests for auth routes using Fastify `inject()`:
  - `GET /api/v1/auth/login` → returns redirect to Spotify authorize URL with correct params
  - `GET /api/v1/auth/callback?code=...&state=...` → exchanges token, sets cookie, redirects
  - `GET /api/v1/auth/me` with valid session → 200 with user info
  - `GET /api/v1/auth/me` without session → 401 with error envelope
  - `POST /api/v1/auth/logout` → clears cookie, returns 200
- Cookie property assertions: verify `httpOnly`, `secure`, `sameSite`, `path` values.
- Mock Spotify API responses in tests — do NOT call real Spotify endpoints.
- CI must pass: `pnpm check:ci` (lint + typecheck + test + contracts + security).

### Latest Technical Information (Captured During Workflow)

**Spotify API — February 2026 Changes (CRITICAL):**
- Dev Mode now requires Spotify Premium account (effective Feb 11, 2026).
- Max 1 Dev Mode Client ID per developer, max 5 test users (from Mar 9 for existing apps).
- **Audio-features endpoint is DEPRECATED** (since Nov 2024) — returns 403 for new apps. This impacts future mood/audio-feature stories (Epic 2) but does NOT block this auth story.
- Several save/follow/unfollow endpoints have been replaced with generic library endpoints using Spotify URIs.
- Search results limited to 10 per request in Dev Mode (use `offset` for pagination).
- PKCE flow remains the recommended auth method; implicit grant flow is fully deprecated.
- Token refresh works without `client_secret` when using PKCE flow.

**Fastify v5 — Cookie & Session Plugins:**
- `@fastify/cookie` v11.x is compatible with Fastify v5. Use `setCookie(name, value, options)` API.
- `@fastify/secure-session` provides stateless encrypted cookies via libsodium. Good for session data stored entirely in cookie.
- `@fastify/session` provides server-side session with pluggable stores (Redis, etc.). Default store leaks memory — NOT for production.
- **Recommended approach for this story:** Use `@fastify/cookie` with signed cookies containing only a session ID. Store all token data server-side in the auth repository. This is simpler and more secure than storing encrypted token data in cookies.
- Fastify v5 hooks for auth: use `onRequest` hook for cookie-based auth (no body needed). Use `preHandler` only if auth token is in request body.
- Fastify v5 requires full JSON Schema for route validation (no shorthand).

### Project Context Reference
- Architecture doc: `_bmad-output/planning-artifacts/architecture.md`
  - Section: Authentication & Security
  - Section: API & Communication Patterns
  - Section: Implementation Patterns & Consistency Rules > Naming Patterns
- PRD: `_bmad-output/planning-artifacts/prd.md`
  - FR1: New users can authenticate with Spotify
  - NFR4: Token data encrypted in transit and at rest
  - NFR5: Session artifacts protected from client-side script access
  - NFR7: Security events logged for audit
- UX Spec: `_bmad-output/planning-artifacts/ux-design-specification.md`
  - Journey 1: First-Session Wrapped Reveal (auth → redirect to insights)
  - Section: Effortless Interactions (seamless Spotify connection)
- Previous Story: `_bmad-output/implementation-artifacts/1-1-initialize-product-foundations-for-secure-spotify-integration.md`
  - Established: Fastify app factory pattern (`createApp(env)`), error envelope, health route pattern, env validation

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Story-12-Connect-Spotify-and-Create-a-Secure-User-Session]
- [Source: _bmad-output/planning-artifacts/architecture.md#Authentication--Security]
- [Source: _bmad-output/planning-artifacts/architecture.md#API--Communication-Patterns]
- [Source: _bmad-output/planning-artifacts/architecture.md#Implementation-Patterns--Consistency-Rules]
- [Source: _bmad-output/planning-artifacts/prd.md#User-Identity--Access]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md#Journey-1-First-Session-Wrapped-Reveal]
- [Source: _bmad-output/implementation-artifacts/1-1-initialize-product-foundations-for-secure-spotify-integration.md]
- [Source: Spotify PKCE Flow — https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow]
- [Source: Spotify Feb 2026 Changes — https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

- `pnpm install`
- `pnpm --filter @soundscope/contracts test`
- `pnpm --filter @soundscope/api test -- tests/env.test.ts tests/health-route.test.ts`
- `pnpm --filter @soundscope/api test -- tests/spotify-oauth-service.test.ts tests/session-service.test.ts`
- `pnpm --filter @soundscope/api test -- tests/auth-routes.test.ts`
- `pnpm --filter @soundscope/api test -- tests/env.test.ts tests/spotify-oauth-service.test.ts tests/auth-routes.test.ts tests/health-route.test.ts tests/session-service.test.ts`
- `pnpm check:ci`

### Completion Notes List

- Implemented server-side Spotify OAuth Authorization Code + PKCE flow with secure state/verifier handling and token exchange service.
- Added encrypted in-memory auth repository for token/session persistence and state tracking, with session lifecycle service.
- Registered signed cookie support and implemented `/api/v1/auth/login`, `/callback`, `/logout`, and `/me` routes under `/api/v1/auth`.
- Implemented `onRequest` auth guard with standard `UNAUTHORIZED` error envelope behavior.
- Added shared auth contracts (`SessionUser`, auth `/me` response, auth error codes) and exported them through contracts index.
- Added web login route and Next.js middleware to redirect unauthenticated users to `/login` and route authenticated users to product entry.
- Added and passed unit/integration tests for PKCE, token exchange, auth routes, cookie attributes, guard behavior, and error envelopes.
- Completed full validation gates with `pnpm check:ci` (lint, typecheck, tests, contracts, security).
- Applied senior code review fixes:
  - restricted callback redirects to configured `WEB_APP_ORIGIN` to prevent open redirects
  - enforced OAuth state expiration and cleanup
  - persisted real Spotify profile data (`id`, `display_name`) during callback
  - preserved refresh tokens when Spotify refresh responses do not rotate them
  - added structured auth failure logging for unauthorized and callback failure paths
  - synchronized File List with actual git working tree changes for audit transparency

### File List

- `.github/workflows/ci.yml`
- `.gitignore`
- `.npmrc`
- `CLAUDE.md`
- `_bmad-output/implementation-artifacts/.sprint-status-step2-structure.yaml`
- `_bmad-output/implementation-artifacts/.sprint-status-step3-detected.yaml`
- `_bmad-output/implementation-artifacts/1-1-initialize-product-foundations-for-secure-spotify-integration.md`
- `_bmad-output/implementation-artifacts/1-2-connect-spotify-and-create-a-secure-user-session.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`
- `_bmad-output/planning-artifacts/architecture.md`
- `_bmad-output/planning-artifacts/epics.md`
- `_bmad-output/planning-artifacts/implementation-readiness-report-2026-02-14.md`
- `_bmad-output/planning-artifacts/prd-validation-report.md`
- `_bmad-output/planning-artifacts/prd.md`
- `_bmad-output/planning-artifacts/product-brief-soundscope-2026-02-13.md`
- `_bmad-output/planning-artifacts/ux-design-directions.html`
- `_bmad-output/planning-artifacts/ux-design-specification.md`
- `_bmad-output/workflow-status.yaml`
- `apps/api/.env.example`
- `apps/api/package.json`
- `apps/api/src/app.ts`
- `apps/api/src/config/env.ts`
- `apps/api/src/plugins/auth-cookie.ts`
- `apps/api/src/repositories/auth-repository.ts`
- `apps/api/src/repositories/health-repository.ts`
- `apps/api/src/routes/auth/auth-guard.ts`
- `apps/api/src/routes/auth/callback.ts`
- `apps/api/src/routes/auth/index.ts`
- `apps/api/src/routes/auth/login.ts`
- `apps/api/src/routes/auth/logout.ts`
- `apps/api/src/routes/auth/me.ts`
- `apps/api/src/routes/auth/types.ts`
- `apps/api/src/routes/health.ts`
- `apps/api/src/schemas/error-envelope.ts`
- `apps/api/src/schemas/index.ts`
- `apps/api/src/server.ts`
- `apps/api/src/services/auth/session-service.ts`
- `apps/api/src/services/auth/spotify-oauth-service.ts`
- `apps/api/src/services/health-service.ts`
- `apps/api/tests/auth-routes.test.ts`
- `apps/api/tests/env.test.ts`
- `apps/api/tests/health-route.test.ts`
- `apps/api/tests/session-service.test.ts`
- `apps/api/tests/spotify-oauth-service.test.ts`
- `apps/api/tsconfig.build.json`
- `apps/api/tsconfig.json`
- `apps/api/vitest.config.ts`
- `apps/web/.env.example`
- `apps/web/next.config.ts`
- `apps/web/package.json`
- `apps/web/scripts/validate-env.mjs`
- `apps/web/src/app/(auth)/login/page.tsx`
- `apps/web/src/app/globals.css`
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/components/ui/.gitkeep`
- `apps/web/src/config/env.ts`
- `apps/web/src/features/.gitkeep`
- `apps/web/src/lib/startup.ts`
- `apps/web/src/middleware.ts`
- `apps/web/tests/env.test.ts`
- `apps/web/tsconfig.json`
- `apps/web/vitest.config.ts`
- `eslint.config.mjs`
- `package.json`
- `packages/config/eslint/base.mjs`
- `packages/config/index.ts`
- `packages/config/package.json`
- `packages/config/tsconfig.json`
- `packages/config/tsconfig/base.json`
- `packages/contracts/package.json`
- `packages/contracts/src/index.ts`
- `packages/contracts/src/schemas/auth.ts`
- `packages/contracts/src/schemas/error-envelope.ts`
- `packages/contracts/src/schemas/health.ts`
- `packages/contracts/src/schemas/index.ts`
- `packages/contracts/tests/schemas.test.ts`
- `packages/contracts/tsconfig.build.json`
- `packages/contracts/tsconfig.json`
- `packages/contracts/vitest.config.ts`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`
- `scripts/security-check.mjs`
- `tsconfig.base.json`
## Change Log
- 2026-02-16: Implemented Story 1.2 OAuth/session flow end-to-end with secure cookie sessions, auth routes/guard, web login integration, shared auth contracts, and comprehensive automated tests.
- 2026-02-16: Senior code review auto-fixes applied for redirect hardening, OAuth state expiry enforcement, Spotify profile persistence, refresh-token rotation safety, auth failure logging, and File List reconciliation.

## Senior Developer Review (AI)

### Review Date
2026-02-16

### Outcome
Approve

### Summary
- Verified Acceptance Criteria and tasks against implementation evidence in source and tests.
- Identified and fixed 6 issues (2 High, 4 Medium) in security, reliability, and documentation traceability.
- Re-ran full quality gates after fixes and confirmed green CI-equivalent checks.

### Action Items
- [x] [HIGH] Prevent open redirect by enforcing configured `WEB_APP_ORIGIN`.
- [x] [HIGH] Ensure `spotify_profile` is actually persisted from Spotify callback flow.
- [x] [MEDIUM] Enforce OAuth state TTL/expiry handling.
- [x] [MEDIUM] Preserve refresh token when provider refresh response omits rotated token.
- [x] [MEDIUM] Add structured auth failure logging for security/audit visibility.
- [x] [MEDIUM] Reconcile story File List with actual git working tree changes.

## Story Completion Status
- Story implementation complete and reviewed.
- Ready for downstream planning/release flow.
