import { describe, expect, it, vi } from "vitest";

import { SpotifyOAuthService } from "../src/services/auth/spotify-oauth-service.js";

describe("SpotifyOAuthService", () => {
  it("generates PKCE verifier/challenge pair", () => {
    const service = new SpotifyOAuthService({
      clientId: "spotify-client-id",
      redirectUri: "http://localhost:4000/api/v1/auth/callback"
    });

    const { codeVerifier, codeChallenge } = service.generatePkcePair();

    expect(codeVerifier.length).toBeGreaterThanOrEqual(43);
    expect(codeVerifier.length).toBeLessThanOrEqual(128);
    expect(codeChallenge).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it("builds authorization URL with required OAuth parameters", () => {
    const service = new SpotifyOAuthService({
      clientId: "spotify-client-id",
      redirectUri: "http://localhost:4000/api/v1/auth/callback"
    });

    const authorizationUrl = service.buildAuthorizationUrl({
      state: "state-123",
      codeChallenge: "challenge-123"
    });
    const url = new URL(authorizationUrl);

    expect(url.origin).toBe("https://accounts.spotify.com");
    expect(url.pathname).toBe("/authorize");
    expect(url.searchParams.get("response_type")).toBe("code");
    expect(url.searchParams.get("client_id")).toBe("spotify-client-id");
    expect(url.searchParams.get("redirect_uri")).toBe(
      "http://localhost:4000/api/v1/auth/callback"
    );
    expect(url.searchParams.get("code_challenge_method")).toBe("S256");
    expect(url.searchParams.get("code_challenge")).toBe("challenge-123");
    expect(url.searchParams.get("state")).toBe("state-123");
    expect(url.searchParams.get("scope")).toBe(
      "user-top-read user-read-recently-played user-read-private"
    );
  });

  it("exchanges authorization code using x-www-form-urlencoded token request", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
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
    );

    const service = new SpotifyOAuthService({
      clientId: "spotify-client-id",
      redirectUri: "http://localhost:4000/api/v1/auth/callback",
      fetchImpl: fetchMock
    });

    const response = await service.exchangeAuthorizationCode({
      code: "auth-code",
      codeVerifier: "pkce-verifier"
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://accounts.spotify.com/api/token",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      })
    );

    const requestInit = fetchMock.mock.calls[0]?.[1];
    const requestBody = requestInit?.body as string;
    const body = new URLSearchParams(requestBody);

    expect(body.get("grant_type")).toBe("authorization_code");
    expect(body.get("code")).toBe("auth-code");
    expect(body.get("redirect_uri")).toBe("http://localhost:4000/api/v1/auth/callback");
    expect(body.get("client_id")).toBe("spotify-client-id");
    expect(body.get("code_verifier")).toBe("pkce-verifier");
    expect(response.accessToken).toBe("access-token");
    expect(response.refreshToken).toBe("refresh-token");
    expect(response.expiresAt).toBeTypeOf("number");
  });

  it("preserves existing refresh token when Spotify does not rotate it", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          access_token: "new-access-token",
          token_type: "Bearer",
          scope: "user-top-read user-read-recently-played user-read-private",
          expires_in: 3600
        }),
        { status: 200 }
      )
    );

    const service = new SpotifyOAuthService({
      clientId: "spotify-client-id",
      redirectUri: "http://localhost:4000/api/v1/auth/callback",
      fetchImpl: fetchMock
    });

    const response = await service.refreshAccessToken("existing-refresh-token");

    expect(response.accessToken).toBe("new-access-token");
    expect(response.refreshToken).toBe("existing-refresh-token");
  });

  it("fetches current spotify profile", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "spotify-user-1",
          display_name: "Test User"
        }),
        { status: 200 }
      )
    );

    const service = new SpotifyOAuthService({
      clientId: "spotify-client-id",
      redirectUri: "http://localhost:4000/api/v1/auth/callback",
      fetchImpl: fetchMock
    });

    const profile = await service.getCurrentUserProfile("access-token");

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.spotify.com/v1/me",
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          Authorization: "Bearer access-token"
        })
      })
    );
    expect(profile).toEqual({
      id: "spotify-user-1",
      displayName: "Test User"
    });
  });
});
