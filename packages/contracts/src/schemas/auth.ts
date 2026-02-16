export const authErrorCodes = [
  "UNAUTHORIZED",
  "OAUTH_STATE_INVALID",
  "OAUTH_CALLBACK_INVALID",
  "OAUTH_TOKEN_EXCHANGE_FAILED"
] as const;

export type AuthErrorCode = (typeof authErrorCodes)[number];

export const sessionUserSchema = {
  $id: "SessionUser",
  type: "object",
  additionalProperties: false,
  required: ["id", "provider", "spotifyProfile"],
  properties: {
    id: { type: "string", minLength: 1 },
    provider: { type: "string", const: "spotify" },
    spotifyProfile: {
      anyOf: [
        {
          type: "null"
        },
        {
          type: "object",
          additionalProperties: false,
          required: ["id"],
          properties: {
            id: { type: "string", minLength: 1 },
            displayName: { type: "string" }
          }
        }
      ]
    }
  }
} as const;

export type SessionUser = {
  id: string;
  provider: "spotify";
  spotifyProfile: {
    id: string;
    displayName?: string;
  } | null;
};

export const authMeResponseSchema = {
  $id: "AuthMeResponse",
  type: "object",
  additionalProperties: false,
  required: ["user"],
  properties: {
    user: {
      type: "object",
      additionalProperties: false,
      required: ["id", "provider", "spotifyProfile"],
      properties: {
        id: { type: "string", minLength: 1 },
        provider: { type: "string", const: "spotify" },
        spotifyProfile: {
          anyOf: [
            {
              type: "null"
            },
            {
              type: "object",
              additionalProperties: false,
              required: ["id"],
              properties: {
                id: { type: "string", minLength: 1 },
                displayName: { type: "string" }
              }
            }
          ]
        }
      }
    }
  }
} as const;

export type AuthMeResponse = {
  user: SessionUser;
};
