import type { FastifyInstance } from "fastify";

import type { AuthRouteDependencies } from "./types.js";
import {
  getCookieSecureOption,
  getSignedSessionId,
  SESSION_COOKIE_MAX_AGE_SECONDS,
  SESSION_COOKIE_NAME
} from "./types.js";

export async function registerLogoutRoute(
  app: FastifyInstance,
  deps: AuthRouteDependencies
): Promise<void> {
  app.post(
    "/logout",
    {
      schema: {
        tags: ["auth"],
        response: {
          200: {
            type: "object",
            additionalProperties: false,
            required: ["success"],
            properties: {
              success: { type: "boolean", const: true }
            }
          }
        }
      }
    },
    async (request, reply) => {
      const sessionId = getSignedSessionId(request);

      if (sessionId) {
        deps.sessionService.destroySession(sessionId);
      }

      reply.clearCookie(SESSION_COOKIE_NAME, {
        httpOnly: true,
        secure: getCookieSecureOption(deps.env),
        sameSite: "lax",
        path: "/",
        signed: true,
        maxAge: SESSION_COOKIE_MAX_AGE_SECONDS
      });

      return {
        success: true
      };
    }
  );
}
