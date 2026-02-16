import fastifyCookie from "@fastify/cookie";
import type { FastifyInstance } from "fastify";

import type { ApiEnv } from "../config/env.js";

export async function registerAuthCookiePlugin(
  app: FastifyInstance,
  options: { env: ApiEnv }
): Promise<void> {
  app.register(fastifyCookie, {
    secret: options.env.SESSION_SECRET,
    hook: "onRequest"
  });
}
