import { createHash, randomBytes, randomUUID } from "node:crypto";

const SPOTIFY_AUTHORIZE_URL = "https://accounts.spotify.com/authorize";
const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_ME_URL = "https://api.spotify.com/v1/me";
const DEFAULT_SCOPES = [
  "user-top-read",
  "user-read-recently-played",
  "user-read-private"
];

export type OAuthServiceOptions = {
  clientId: string;
  redirectUri: string;
  fetchImpl?: typeof fetch;
};

export type SpotifyTokenResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  scope: string;
  expiresAt: number;
};

export type SpotifyProfileResponse = {
  id: string;
  displayName?: string;
};

export class SpotifyOAuthService {
  private readonly fetchImpl: typeof fetch;

  constructor(private readonly options: OAuthServiceOptions) {
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  generateState(): string {
    return randomUUID();
  }

  generatePkcePair(): { codeVerifier: string; codeChallenge: string } {
    const codeVerifier = randomBytes(64).toString("base64url");
    const codeChallenge = this.getCodeChallenge(codeVerifier);

    return { codeVerifier, codeChallenge };
  }

  buildAuthorizationUrl(input: { state: string; codeChallenge: string }): string {
    const url = new URL(SPOTIFY_AUTHORIZE_URL);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("client_id", this.options.clientId);
    url.searchParams.set("redirect_uri", this.options.redirectUri);
    url.searchParams.set("code_challenge_method", "S256");
    url.searchParams.set("code_challenge", input.codeChallenge);
    url.searchParams.set("state", input.state);
    url.searchParams.set("scope", DEFAULT_SCOPES.join(" "));

    return url.toString();
  }

  async exchangeAuthorizationCode(input: {
    code: string;
    codeVerifier: string;
  }): Promise<SpotifyTokenResponse> {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code: input.code,
      redirect_uri: this.options.redirectUri,
      client_id: this.options.clientId,
      code_verifier: input.codeVerifier
    });

    return this.requestToken(body);
  }

  async refreshAccessToken(refreshToken: string): Promise<SpotifyTokenResponse> {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: this.options.clientId
    });

    return this.requestToken(body, refreshToken);
  }

  async getCurrentUserProfile(accessToken: string): Promise<SpotifyProfileResponse> {
    const response = await this.fetchImpl(SPOTIFY_ME_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Spotify profile request failed (${response.status}): ${text}`);
    }

    const payload = (await response.json()) as {
      id: string;
      display_name?: string;
    };

    if (!payload.id) {
      throw new Error("Spotify profile response missing required id");
    }

    return {
      id: payload.id,
      displayName: payload.display_name
    };
  }

  private getCodeChallenge(codeVerifier: string): string {
    return createHash("sha256").update(codeVerifier).digest("base64url");
  }

  private async requestToken(
    body: URLSearchParams,
    fallbackRefreshToken?: string
  ): Promise<SpotifyTokenResponse> {
    const response = await this.fetchImpl(SPOTIFY_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: body.toString()
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Spotify token request failed (${response.status}): ${text}`);
    }

    const payload = (await response.json()) as {
      access_token: string;
      refresh_token?: string;
      token_type: string;
      scope: string;
      expires_in: number;
    };

    return {
      accessToken: payload.access_token,
      refreshToken: payload.refresh_token ?? fallbackRefreshToken ?? "",
      tokenType: payload.token_type,
      scope: payload.scope,
      expiresAt: Date.now() + payload.expires_in * 1000
    };
  }
}
