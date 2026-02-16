import { authMeResponseSchema, errorEnvelopeSchema } from "@soundscope/contracts";
import type { FastifyInstance } from "fastify";

import { createAuthGuard } from "./auth-guard.js";
import type { AuthRouteDependencies } from "./types.js";

export async function registerMeRoute(
  app: FastifyInstance,
  deps: AuthRouteDependencies
): Promise<void> {
  app.get(
    "/me",
    {
      onRequest: createAuthGuard(deps.sessionService),
      schema: {
        tags: ["auth"],
        response: {
          200: authMeResponseSchema,
          401: errorEnvelopeSchema
        }
      }
    },
    async (request) => {
      return {
        user: request.authSessionUser
      };
    }
  );
}
