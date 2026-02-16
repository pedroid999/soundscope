import type { FastifyInstance } from "fastify";

import type { AuthRouteDependencies } from "./types.js";
import {
  normalizeRedirectPath,
  normalizeWebOrigin,
  resolveTrustedWebOrigin
} from "./types.js";

type LoginQuery = {
  redirectPath?: string;
  webOrigin?: string;
};

function getRequestWebOrigin(
  queryWebOrigin: string | undefined,
  requestHeaders: Record<string, string | string[] | undefined>
): string {
  if (queryWebOrigin) {
    return normalizeWebOrigin(queryWebOrigin);
  }

  const originHeader = requestHeaders.origin;
  if (typeof originHeader === "string") {
    return normalizeWebOrigin(originHeader);
  }

  const refererHeader = requestHeaders.referer;
  if (typeof refererHeader === "string") {
    try {
      return new URL(refererHeader).origin;
    } catch {
      return normalizeWebOrigin(undefined);
    }
  }

  return normalizeWebOrigin(undefined);
}

export async function registerLoginRoute(
  app: FastifyInstance,
  deps: AuthRouteDependencies
): Promise<void> {
  app.get<{ Querystring: LoginQuery }>(
    "/login",
    {
      schema: {
        tags: ["auth"],
        querystring: {
          type: "object",
          additionalProperties: false,
          properties: {
            redirectPath: { type: "string" },
            webOrigin: { type: "string" }
          }
        }
      }
    },
    async (request, reply) => {
      const query = request.query;
      const redirectPath = normalizeRedirectPath(query.redirectPath);
      const candidateOrigin = getRequestWebOrigin(query.webOrigin, request.headers);
      const webOrigin = resolveTrustedWebOrigin({
        candidateOrigin,
        configuredOrigin: deps.env.WEB_APP_ORIGIN
      });

      if (candidateOrigin !== webOrigin) {
        request.log.warn(
          {
            event: "auth.login.untrusted_web_origin",
            candidateOrigin,
            configuredOrigin: deps.env.WEB_APP_ORIGIN
          },
          "Rejected untrusted web origin during auth login"
        );
      }

      const state = deps.spotifyOAuthService.generateState();
      const { codeVerifier, codeChallenge } = deps.spotifyOAuthService.generatePkcePair();

      deps.repository.saveOAuthState(state, {
        codeVerifier,
        redirectPath,
        webOrigin
      });

      const authorizationUrl = deps.spotifyOAuthService.buildAuthorizationUrl({
        state,
        codeChallenge
      });

      return reply.redirect(authorizationUrl, 302);
    }
  );
}
