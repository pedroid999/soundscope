import { describe, expect, it } from "vitest";

import { getApiEnv } from "../src/config/env.js";

describe("api env validation", () => {
  it("accepts valid environment variables", () => {
    const env = getApiEnv({
      API_HOST: "127.0.0.1",
      API_PORT: "4000",
      NODE_ENV: "test",
      WEB_APP_ORIGIN: "http://localhost:3000",
      SPOTIFY_CLIENT_ID: "spotify-client-id",
      SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
      SPOTIFY_REDIRECT_URI: "http://localhost:4000/api/v1/auth/callback",
      SESSION_SECRET: "test-session-secret"
    });

    expect(env.API_PORT).toBe(4000);
    expect(env.NODE_ENV).toBe("test");
  });

  it("fails with explicit error when required vars are missing", () => {
    expect(() =>
      getApiEnv({
        API_HOST: "127.0.0.1",
        API_PORT: "4000",
        NODE_ENV: "test",
        WEB_APP_ORIGIN: "http://localhost:3000",
        SPOTIFY_CLIENT_ID: "spotify-client-id",
        SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
        SPOTIFY_REDIRECT_URI: "http://localhost:4000/api/v1/auth/callback"
      })
    ).toThrow(/Invalid API environment configuration/);
  });

  it("fails when SPOTIFY_REDIRECT_URI is missing", () => {
    expect(() =>
      getApiEnv({
        API_HOST: "127.0.0.1",
        API_PORT: "4000",
        NODE_ENV: "test",
        WEB_APP_ORIGIN: "http://localhost:3000",
        SPOTIFY_CLIENT_ID: "spotify-client-id",
        SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
        SESSION_SECRET: "test-session-secret"
      })
    ).toThrow(/SPOTIFY_REDIRECT_URI/);
  });

  it("fails when SESSION_SECRET is missing", () => {
    expect(() =>
      getApiEnv({
        API_HOST: "127.0.0.1",
        API_PORT: "4000",
        NODE_ENV: "test",
        WEB_APP_ORIGIN: "http://localhost:3000",
        SPOTIFY_CLIENT_ID: "spotify-client-id",
        SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
        SPOTIFY_REDIRECT_URI: "http://localhost:4000/api/v1/auth/callback"
      })
    ).toThrow(/SESSION_SECRET/);
  });

  it("fails when WEB_APP_ORIGIN is missing", () => {
    expect(() =>
      getApiEnv({
        API_HOST: "127.0.0.1",
        API_PORT: "4000",
        NODE_ENV: "test",
        SPOTIFY_CLIENT_ID: "spotify-client-id",
        SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
        SPOTIFY_REDIRECT_URI: "http://localhost:4000/api/v1/auth/callback",
        SESSION_SECRET: "test-session-secret"
      })
    ).toThrow(/WEB_APP_ORIGIN/);
  });
});
