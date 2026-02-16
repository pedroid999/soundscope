import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from "node:crypto";

export type SpotifyProfile = {
  id: string;
  displayName?: string;
};

export type TokenRecord = {
  userId: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  tokenType: string;
  scope: string;
  spotifyProfile: SpotifyProfile | null;
};

type EncryptedTokenRecord = Omit<TokenRecord, "accessToken" | "refreshToken"> & {
  accessTokenEncrypted: string;
  refreshTokenEncrypted: string;
};

type SessionRecord = {
  sessionId: string;
  userId: string;
  createdAt: number;
};

export type OAuthStateRecord = {
  codeVerifier: string;
  redirectPath: string;
  webOrigin: string;
  createdAt: number;
};

const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;

export class AuthRepository {
  private readonly sessions = new Map<string, SessionRecord>();
  private readonly tokensByUserId = new Map<string, EncryptedTokenRecord>();
  private readonly oauthState = new Map<string, OAuthStateRecord>();
  private readonly key: Buffer;

  constructor(sessionSecret: string) {
    this.key = createHash("sha256").update(sessionSecret).digest();
  }

  createSession(userId: string): string {
    const sessionId = randomUUID();
    this.sessions.set(sessionId, {
      sessionId,
      userId,
      createdAt: Date.now()
    });

    return sessionId;
  }

  getSessionById(sessionId: string): SessionRecord | undefined {
    return this.sessions.get(sessionId);
  }

  deleteSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  saveTokenRecord(record: TokenRecord): void {
    this.tokensByUserId.set(record.userId, {
      userId: record.userId,
      accessTokenEncrypted: this.encrypt(record.accessToken),
      refreshTokenEncrypted: this.encrypt(record.refreshToken),
      expiresAt: record.expiresAt,
      tokenType: record.tokenType,
      scope: record.scope,
      spotifyProfile: record.spotifyProfile
    });
  }

  getTokenRecordByUserId(userId: string): TokenRecord | undefined {
    const record = this.tokensByUserId.get(userId);

    if (!record) {
      return undefined;
    }

    return {
      userId: record.userId,
      accessToken: this.decrypt(record.accessTokenEncrypted),
      refreshToken: this.decrypt(record.refreshTokenEncrypted),
      expiresAt: record.expiresAt,
      tokenType: record.tokenType,
      scope: record.scope,
      spotifyProfile: record.spotifyProfile
    };
  }

  deleteTokenRecordByUserId(userId: string): void {
    this.tokensByUserId.delete(userId);
  }

  saveOAuthState(state: string, record: Omit<OAuthStateRecord, "createdAt">): void {
    this.pruneExpiredOAuthState();
    this.oauthState.set(state, {
      ...record,
      createdAt: Date.now()
    });
  }

  consumeOAuthState(state: string): OAuthStateRecord | undefined {
    const record = this.oauthState.get(state);
    this.oauthState.delete(state);

    if (!record) {
      return undefined;
    }

    if (Date.now() - record.createdAt > OAUTH_STATE_TTL_MS) {
      return undefined;
    }

    return record;
  }

  clear(): void {
    this.sessions.clear();
    this.tokensByUserId.clear();
    this.oauthState.clear();
  }

  private encrypt(value: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", this.key, iv);
    const ciphertext = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();

    return `${iv.toString("base64url")}.${tag.toString("base64url")}.${ciphertext.toString("base64url")}`;
  }

  private decrypt(payload: string): string {
    const [ivB64, tagB64, ciphertextB64] = payload.split(".");

    if (!ivB64 || !tagB64 || !ciphertextB64) {
      throw new Error("Invalid encrypted payload");
    }

    const decipher = createDecipheriv(
      "aes-256-gcm",
      this.key,
      Buffer.from(ivB64, "base64url")
    );
    decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
    const plaintext = Buffer.concat([
      decipher.update(Buffer.from(ciphertextB64, "base64url")),
      decipher.final()
    ]);

    return plaintext.toString("utf8");
  }

  private pruneExpiredOAuthState(): void {
    const now = Date.now();

    for (const [state, record] of this.oauthState.entries()) {
      if (now - record.createdAt > OAUTH_STATE_TTL_MS) {
        this.oauthState.delete(state);
      }
    }
  }
}
