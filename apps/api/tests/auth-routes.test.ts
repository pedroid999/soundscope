import { afterEach, describe, expect, it, vi } from "vitest";

import { createApp } from "../src/app.js";

const testEnv = {
  API_HOST: "127.0.0.1",
  API_PORT: 4000,
  NODE_ENV: "test" as const,
  WEB_APP_ORIGIN: "https://localhost:3000",
  SPOTIFY_CLIENT_ID: "spotify-client-id",
  SPOTIFY_CLIENT_SECRET: "spotify-client-secret",
  SPOTIFY_REDIRECT_URI: "https://localhost/api/v1/auth/callback",
  SESSION_SECRET: "test-session-secret-123"
};

describe("auth routes", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("redirects to Spotify authorize URL with PKCE params", async () => {
    const app = createApp(testEnv);

    const response = await app.inject({
      method: "GET",
      url: "/api/v1/auth/login?redirectPath=%2F&webOrigin=https%3A%2F%2Flocalhost%3A3000"
    });

    expect(response.statusCode).toBe(302);
    expect(response.headers.location).toBeDefined();

    const location = new URL(response.headers.location ?? "");

    expect(location.origin).toBe("https://accounts.spotify.com");
    expect(location.pathname).toBe("/authorize");
    expect(location.searchParams.get("response_type")).toBe("code");
    expect(location.searchParams.get("client_id")).toBe("spotify-client-id");
    expect(location.searchParams.get("redirect_uri")).toBe(
      "https://localhost/api/v1/auth/callback"
    );
    expect(location.searchParams.get("code_challenge_method")).toBe("S256");
    expect(location.searchParams.get("code_challenge")).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(location.searchParams.get("state")).toBeTruthy();

    await app.close();
  });

  it("creates session on callback, exposes /me, and clears session on logout", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            access_token: "access-token",
            token_type: "Bearer",
            scope: "user-top-read user-read-recently-played user-read-private",
            expires_in: 3600,
            refresh_token: "refresh-token"
          }),
          { status: 200 }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "spotify-user-1",
            display_name: "Test User"
          }),
          { status: 200 }
        )
      );

    const app = createApp(testEnv);

    const loginResponse = await app.inject({
      method: "GET",
      url: "/api/v1/auth/login?redirectPath=%2F&webOrigin=https%3A%2F%2Flocalhost%3A3000"
    });
    const loginLocation = new URL(loginResponse.headers.location ?? "");
    const state = loginLocation.searchParams.get("state");

    expect(state).toBeTruthy();

    const callbackResponse = await app.inject({
      method: "GET",
      url: `https://localhost/api/v1/auth/callback?code=auth-code&state=${state}`
    });

    expect(callbackResponse.statusCode).toBe(302);
    expect(callbackResponse.headers.location).toBe("https://localhost:3000/");

    const callbackSetCookie = callbackResponse.headers["set-cookie"];
    const setCookieValue = Array.isArray(callbackSetCookie)
      ? callbackSetCookie[0] ?? ""
      : callbackSetCookie ?? "";

    expect(setCookieValue).toContain("HttpOnly");
    expect(setCookieValue).toContain("SameSite=Lax");
    expect(setCookieValue).toContain("Path=/");
    expect(setCookieValue).toContain("Secure");

    const cookieHeader = setCookieValue.split(";")[0] ?? "";

    const meResponse = await app.inject({
      method: "GET",
      url: "/api/v1/auth/me",
      headers: {
        cookie: cookieHeader
      }
    });

    expect(meResponse.statusCode).toBe(200);
    expect(meResponse.json()).toMatchObject({
      user: {
        provider: "spotify"
      }
    });

    const logoutResponse = await app.inject({
      method: "POST",
      url: "/api/v1/auth/logout",
      headers: {
        cookie: cookieHeader
      }
    });

    expect(logoutResponse.statusCode).toBe(200);
    expect(logoutResponse.json()).toEqual({ success: true });
    const logoutSetCookie = logoutResponse.headers["set-cookie"];
    const logoutCookieValue = Array.isArray(logoutSetCookie)
      ? logoutSetCookie[0] ?? ""
      : logoutSetCookie ?? "";
    expect(logoutCookieValue).toContain("Max-Age=0");

    const meAfterLogout = await app.inject({
      method: "GET",
      url: "/api/v1/auth/me",
      headers: {
        cookie: cookieHeader
      }
    });

    expect(meAfterLogout.statusCode).toBe(401);
    expect(meAfterLogout.json()).toEqual({
      error: {
        code: "UNAUTHORIZED",
        message: "Authentication required"
      }
    });

    await app.close();
  });

  it("ignores untrusted webOrigin and redirects to configured web origin", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            access_token: "access-token",
            token_type: "Bearer",
            scope: "user-top-read user-read-recently-played user-read-private",
            expires_in: 3600,
            refresh_token: "refresh-token"
          }),
          { status: 200 }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "spotify-user-1",
            display_name: "Test User"
          }),
          { status: 200 }
        )
      );

    const app = createApp(testEnv);

    const loginResponse = await app.inject({
      method: "GET",
      url: "/api/v1/auth/login?redirectPath=%2Fwelcome&webOrigin=https%3A%2F%2Fevil.example"
    });
    const loginLocation = new URL(loginResponse.headers.location ?? "");
    const state = loginLocation.searchParams.get("state");

    const callbackResponse = await app.inject({
      method: "GET",
      url: `https://localhost/api/v1/auth/callback?code=auth-code&state=${state}`
    });

    expect(callbackResponse.statusCode).toBe(302);
    expect(callbackResponse.headers.location).toBe("https://localhost:3000/welcome");

    await app.close();
  });

  it("rejects expired OAuth state in callback", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-02-16T10:00:00.000Z"));

    const app = createApp(testEnv);

    const loginResponse = await app.inject({
      method: "GET",
      url: "/api/v1/auth/login?redirectPath=%2F&webOrigin=https%3A%2F%2Flocalhost%3A3000"
    });
    const loginLocation = new URL(loginResponse.headers.location ?? "");
    const state = loginLocation.searchParams.get("state");

    vi.setSystemTime(new Date("2026-02-16T10:11:00.000Z"));

    const callbackResponse = await app.inject({
      method: "GET",
      url: `https://localhost/api/v1/auth/callback?code=auth-code&state=${state}`
    });

    expect(callbackResponse.statusCode).toBe(401);
    expect(callbackResponse.json()).toEqual({
      error: {
        code: "OAUTH_STATE_INVALID",
        message: "Invalid or expired OAuth state"
      }
    });

    await app.close();
    vi.useRealTimers();
  });

  it("returns UNAUTHORIZED envelope for unauthenticated /me request", async () => {
    const app = createApp(testEnv);

    const response = await app.inject({
      method: "GET",
      url: "/api/v1/auth/me"
    });

    expect(response.statusCode).toBe(401);
    expect(response.json()).toEqual({
      error: {
        code: "UNAUTHORIZED",
        message: "Authentication required"
      }
    });

    await app.close();
  });
});
