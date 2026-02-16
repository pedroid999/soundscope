import type { FastifyInstance, FastifyPluginOptions } from "fastify";

import type { ApiEnv } from "../../config/env.js";
import { AuthRepository } from "../../repositories/auth-repository.js";
import { SessionService } from "../../services/auth/session-service.js";
import { SpotifyOAuthService } from "../../services/auth/spotify-oauth-service.js";
import { registerCallbackRoute } from "./callback.js";
import { registerLoginRoute } from "./login.js";
import { registerLogoutRoute } from "./logout.js";
import { registerMeRoute } from "./me.js";
import type { AuthRouteDependencies } from "./types.js";

export async function registerAuthRoutes(
  app: FastifyInstance,
  options: FastifyPluginOptions & { env: ApiEnv }
): Promise<void> {
  const repository = new AuthRepository(options.env.SESSION_SECRET);
  const spotifyOAuthService = new SpotifyOAuthService({
    clientId: options.env.SPOTIFY_CLIENT_ID,
    redirectUri: options.env.SPOTIFY_REDIRECT_URI
  });
  const sessionService = new SessionService(repository);

  const deps: AuthRouteDependencies = {
    env: options.env,
    repository,
    sessionService,
    spotifyOAuthService
  };

  await registerLoginRoute(app, deps);
  await registerCallbackRoute(app, deps);
  await registerLogoutRoute(app, deps);
  await registerMeRoute(app, deps);
}
