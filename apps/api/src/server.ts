import { createApp } from "./app.js";
import { getApiEnv } from "./config/env.js";

const env = getApiEnv();
const app = createApp(env);

const shutdown = async (signal: NodeJS.Signals) => {
  app.log.info({ signal }, "Shutting down API server");
  await app.close();
  process.exit(0);
};

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

app
  .listen({
    host: env.API_HOST,
    port: env.API_PORT
  })
  .catch((error) => {
    app.log.error(error, "Failed to start API server");
    process.exit(1);
  });
