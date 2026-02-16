import type { SessionUser } from "@soundscope/contracts";
import type { FastifyReply, FastifyRequest } from "fastify";

import type { ApiEnv } from "../../config/env.js";
import type { AuthRepository } from "../../repositories/auth-repository.js";
import type { SessionService } from "../../services/auth/session-service.js";
import type { SpotifyOAuthService } from "../../services/auth/spotify-oauth-service.js";

export const SESSION_COOKIE_NAME = "soundscope_session";
export const SESSION_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export type AuthRouteDependencies = {
  env: ApiEnv;
  repository: AuthRepository;
  sessionService: SessionService;
  spotifyOAuthService: SpotifyOAuthService;
};

declare module "fastify" {
  interface FastifyRequest {
    authSessionId?: string;
    authSessionUser?: SessionUser;
  }
}

export function sendUnauthorized(
  request: FastifyRequest,
  reply: FastifyReply,
  reason = "missing_or_invalid_session"
): void {
  request.log.warn(
    {
      event: "auth.unauthorized",
      reason,
      path: request.url
    },
    "Unauthorized request blocked"
  );

  reply.status(401).send({
    error: {
      code: "UNAUTHORIZED",
      message: "Authentication required"
    }
  });
}

export function getSignedSessionId(request: FastifyRequest): string | undefined {
  const rawCookie = request.cookies[SESSION_COOKIE_NAME];

  if (!rawCookie) {
    return undefined;
  }

  const unsigned = request.unsignCookie(rawCookie);

  if (!unsigned.valid || !unsigned.value) {
    return undefined;
  }

  return unsigned.value;
}

export function normalizeRedirectPath(path: string | undefined): string {
  if (!path) {
    return "/";
  }

  if (!path.startsWith("/") || path.startsWith("//")) {
    return "/";
  }

  return path;
}

export function normalizeWebOrigin(origin: string | undefined): string {
  if (!origin) {
    return "http://localhost:3000";
  }

  try {
    return new URL(origin).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export function getCookieSecureOption(env: ApiEnv): true | "auto" {
  return env.NODE_ENV === "development" ? "auto" : true;
}

export function resolveTrustedWebOrigin(input: {
  candidateOrigin: string | undefined;
  configuredOrigin: string;
}): string {
  const configuredOrigin = normalizeWebOrigin(input.configuredOrigin);
  const normalizedCandidate = normalizeWebOrigin(input.candidateOrigin);

  return normalizedCandidate === configuredOrigin
    ? normalizedCandidate
    : configuredOrigin;
}
