import { describe, expect, it } from "vitest";

import { createApp } from "../src/app.js";

describe("health route", () => {
  it("returns schema-compliant health payload", async () => {
    const app = createApp({
      API_HOST: "127.0.0.1",
      API_PORT: 4000,
      NODE_ENV: "test",
      WEB_APP_ORIGIN: "http://localhost:3000",
      SPOTIFY_CLIENT_ID: "spotify-client-id",
      SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
      SPOTIFY_REDIRECT_URI: "http://localhost:4000/api/v1/auth/callback",
      SESSION_SECRET: "test-session-secret"
    });

    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      status: "ok",
      service: "soundscope-api"
    });

    await app.close();
  });
});
