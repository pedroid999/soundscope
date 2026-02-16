import type { FastifyReply, FastifyRequest } from "fastify";

import type { SessionService } from "../../services/auth/session-service.js";
import { getSignedSessionId, sendUnauthorized } from "./types.js";

export function createAuthGuard(sessionService: SessionService) {
  return async function authGuard(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    const sessionId = getSignedSessionId(request);

    if (!sessionId) {
      sendUnauthorized(request, reply, "missing_session_cookie");
      return;
    }

    const user = sessionService.getSessionUser(sessionId);

    if (!user) {
      sendUnauthorized(request, reply, "invalid_or_expired_session");
      return;
    }

    request.authSessionId = sessionId;
    request.authSessionUser = user;
  };
}
