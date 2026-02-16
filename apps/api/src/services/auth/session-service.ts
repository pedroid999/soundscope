import { randomUUID } from "node:crypto";

import type { SessionUser } from "@soundscope/contracts";

import type { AuthRepository, SpotifyProfile } from "../../repositories/auth-repository.js";
import type { SpotifyTokenResponse } from "./spotify-oauth-service.js";

export class SessionService {
  constructor(private readonly repository: AuthRepository) {}

  createSession(input: {
    spotifyProfile: SpotifyProfile | null;
    tokens: SpotifyTokenResponse;
  }): { sessionId: string; user: SessionUser } {
    const userId = input.spotifyProfile?.id
      ? `spotify:${input.spotifyProfile.id}`
      : `spotify:${randomUUID()}`;
    const user: SessionUser = {
      id: userId,
      provider: "spotify",
      spotifyProfile: input.spotifyProfile
    };

    this.repository.saveTokenRecord({
      userId,
      accessToken: input.tokens.accessToken,
      refreshToken: input.tokens.refreshToken,
      expiresAt: input.tokens.expiresAt,
      tokenType: input.tokens.tokenType,
      scope: input.tokens.scope,
      spotifyProfile: input.spotifyProfile
    });
    const sessionId = this.repository.createSession(userId);

    return {
      sessionId,
      user
    };
  }

  getSessionUser(sessionId: string): SessionUser | undefined {
    const session = this.repository.getSessionById(sessionId);

    if (!session) {
      return undefined;
    }

    const tokenRecord = this.repository.getTokenRecordByUserId(session.userId);

    return {
      id: session.userId,
      provider: "spotify",
      spotifyProfile: tokenRecord?.spotifyProfile ?? null
    };
  }

  destroySession(sessionId: string): void {
    const session = this.repository.getSessionById(sessionId);
    this.repository.deleteSession(sessionId);

    if (session) {
      this.repository.deleteTokenRecordByUserId(session.userId);
    }
  }
}
