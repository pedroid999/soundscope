import { z } from "zod";

const webEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.url(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development")
});

export type WebEnv = z.infer<typeof webEnvSchema>;

type ProcessWithEnvFileLoader = NodeJS.Process & {
  loadEnvFile?: (path?: string) => void;
};

const processWithEnvFileLoader = process as ProcessWithEnvFileLoader;

function loadDefaultWebEnvFiles() {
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

export function getWebEnv(env?: NodeJS.ProcessEnv): WebEnv {
  if (!env) {
    loadDefaultWebEnvFiles();
  }

  const parsed = webEnvSchema.safeParse(
    env ?? {
      NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
      NODE_ENV: process.env.NODE_ENV
    }
  );

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid web environment configuration: ${issues}`);
  }

  return parsed.data;
}
