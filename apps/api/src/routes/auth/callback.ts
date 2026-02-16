import type { FastifyInstance } from "fastify";

import type { AuthRouteDependencies } from "./types.js";
import {
  getCookieSecureOption,
  normalizeRedirectPath,
  normalizeWebOrigin,
  SESSION_COOKIE_MAX_AGE_SECONDS,
  SESSION_COOKIE_NAME
} from "./types.js";

type CallbackQuery = {
  code?: string;
  state?: string;
  error?: string;
};

export async function registerCallbackRoute(
  app: FastifyInstance,
  deps: AuthRouteDependencies
): Promise<void> {
  app.get<{ Querystring: CallbackQuery }>(
    "/callback",
    {
      schema: {
        tags: ["auth"],
        querystring: {
          type: "object",
          additionalProperties: false,
          properties: {
            code: { type: "string" },
            state: { type: "string" },
            error: { type: "string" }
          }
        },
        response: {
          401: { $ref: "ErrorEnvelope#" },
          502: { $ref: "ErrorEnvelope#" }
        }
      }
    },
    async (request, reply) => {
      const query = request.query;

      if (query.error || !query.code || !query.state) {
        request.log.warn(
          {
            event: "auth.callback.invalid_request",
            spotifyError: query.error,
            hasCode: Boolean(query.code),
            hasState: Boolean(query.state)
          },
          "OAuth callback rejected due to invalid query payload"
        );

        return reply.status(401).send({
          error: {
            code: "OAUTH_CALLBACK_INVALID",
            message: "OAuth callback is missing required data"
          }
        });
      }

      const stateRecord = deps.repository.consumeOAuthState(query.state);

      if (!stateRecord) {
        request.log.warn(
          {
            event: "auth.callback.invalid_or_expired_state",
            state: query.state
          },
          "OAuth callback rejected due to invalid/expired state"
        );

        return reply.status(401).send({
          error: {
            code: "OAUTH_STATE_INVALID",
            message: "Invalid or expired OAuth state"
          }
        });
      }

      try {
        const tokens = await deps.spotifyOAuthService.exchangeAuthorizationCode({
          code: query.code,
          codeVerifier: stateRecord.codeVerifier
        });
        const spotifyProfile = await deps.spotifyOAuthService.getCurrentUserProfile(
          tokens.accessToken
        );
        const session = deps.sessionService.createSession({
          spotifyProfile,
          tokens
        });

        reply.setCookie(SESSION_COOKIE_NAME, session.sessionId, {
          httpOnly: true,
          secure: getCookieSecureOption(deps.env),
          sameSite: "lax",
          path: "/",
          signed: true,
          maxAge: SESSION_COOKIE_MAX_AGE_SECONDS
        });

        const webOrigin = normalizeWebOrigin(stateRecord.webOrigin);
        const redirectPath = normalizeRedirectPath(stateRecord.redirectPath);
        const redirectUrl = new URL(redirectPath, `${webOrigin}/`).toString();

        return reply.redirect(redirectUrl, 302);
      } catch (error) {
        request.log.warn(
          {
            event: "auth.callback.token_or_profile_exchange_failed",
            error
          },
          "OAuth callback failed while exchanging token/profile"
        );

        return reply.status(502).send({
          error: {
            code: "OAUTH_TOKEN_EXCHANGE_FAILED",
            message: "Failed to exchange authorization code"
          }
        });
      }
    }
  );
}
