import { z } from "zod";

const apiEnvSchema = z.object({
  API_HOST: z.string().min(1),
  API_PORT: z.coerce.number().int().min(1).max(65535),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  WEB_APP_ORIGIN: z.url(),
  SPOTIFY_CLIENT_ID: z.string().min(1),
  SPOTIFY_CLIENT_SECRET: z.string().min(1),
  SPOTIFY_REDIRECT_URI: z.url(),
  SESSION_SECRET: z.string().min(16)
});

export type ApiEnv = z.infer<typeof apiEnvSchema>;

type ProcessWithEnvFileLoader = NodeJS.Process & {
  loadEnvFile?: (path?: string) => void;
};

const processWithEnvFileLoader = process as ProcessWithEnvFileLoader;

function loadDefaultApiEnvFiles() {
  const loadEnvFile = processWithEnvFileLoader.loadEnvFile;

  if (!loadEnvFile) {
    return;
  }

  const tryLoad = (path: string) => {
    try {
      loadEnvFile(path);
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        return;
      }

      throw error;
    }
  };

  tryLoad(".env");
  tryLoad(".env.local");
}

export function getApiEnv(env?: NodeJS.ProcessEnv): ApiEnv {
  if (!env) {
    loadDefaultApiEnvFiles();
  }

  const parsed = apiEnvSchema.safeParse(env ?? process.env);

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid API environment configuration: ${issues}`);
  }

  return parsed.data;
}
