import type { FastifyInstance } from "fastify";

import { errorEnvelopeSchema, healthResponseSchema } from "@soundscope/contracts";

import { HealthService } from "../services/health-service.js";

export async function registerHealthRoute(app: FastifyInstance): Promise<void> {
  const healthService = new HealthService();

  app.get(
    "/health",
    {
      schema: {
        tags: ["health"],
        response: {
          200: healthResponseSchema,
          500: errorEnvelopeSchema
        }
      }
    },
    async () => healthService.getHealth()
  );
}
