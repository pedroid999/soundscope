import Fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import {
  authMeResponseSchema,
  errorEnvelopeSchema,
  healthResponseSchema,
  sessionUserSchema
} from "@soundscope/contracts";

import type { ApiEnv } from "./config/env.js";

import { registerAuthCookiePlugin } from "./plugins/auth-cookie.js";
import { registerAuthRoutes } from "./routes/auth/index.js";
import { registerHealthRoute } from "./routes/health.js";

export function createApp(env: ApiEnv) {
  const app = Fastify({ logger: env.NODE_ENV !== "test" });

  app.addSchema(errorEnvelopeSchema);
  app.addSchema(healthResponseSchema);
  app.addSchema(sessionUserSchema);
  app.addSchema(authMeResponseSchema);

  void app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "SoundScope API",
        version: "0.1.0"
      }
    }
  });

  app.setErrorHandler((error, _request, reply) => {
    const normalizedError = error as { statusCode?: number; message: string };
    const statusCode =
      normalizedError.statusCode && normalizedError.statusCode >= 400
        ? normalizedError.statusCode
        : 500;

    reply.status(statusCode).send({
      error: {
        code: statusCode >= 500 ? "INTERNAL_ERROR" : "BAD_REQUEST",
        message: normalizedError.message
      }
    });
  });

  void app.register(registerHealthRoute);
  void registerAuthCookiePlugin(app, { env });
  void app.register(registerAuthRoutes, {
    env,
    prefix: "/api/v1/auth"
  });

  return app;
}
