import { describe, expect, it } from "vitest";

import { AuthRepository } from "../src/repositories/auth-repository.js";
import { SessionService } from "../src/services/auth/session-service.js";

describe("SessionService", () => {
  it("creates and validates a session user", () => {
    const repository = new AuthRepository("test-session-secret-123");
    const service = new SessionService(repository);

    const created = service.createSession({
      spotifyProfile: {
        id: "spotify-user-1",
        displayName: "Test User"
      },
      tokens: {
        accessToken: "access-token",
        refreshToken: "refresh-token",
        expiresAt: Date.now() + 3_600_000,
        scope: "user-top-read user-read-recently-played",
        tokenType: "Bearer"
      }
    });

    const currentUser = service.getSessionUser(created.sessionId);

    expect(currentUser).toEqual(created.user);
  });

  it("destroys session and token data", () => {
    const repository = new AuthRepository("test-session-secret-123");
    const service = new SessionService(repository);

    const created = service.createSession({
      spotifyProfile: {
        id: "spotify-user-2"
      },
      tokens: {
        accessToken: "access-token",
        refreshToken: "refresh-token",
        expiresAt: Date.now() + 3_600_000,
        scope: "user-top-read user-read-recently-played",
        tokenType: "Bearer"
      }
    });

    service.destroySession(created.sessionId);

    expect(service.getSessionUser(created.sessionId)).toBeUndefined();
    expect(repository.getTokenRecordByUserId(created.user.id)).toBeUndefined();
  });
});
