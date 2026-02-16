export const errorEnvelopeSchema = {
  $id: "ErrorEnvelope",
  type: "object",
  additionalProperties: false,
  required: ["error"],
  properties: {
    error: {
      type: "object",
      additionalProperties: false,
      required: ["code", "message"],
      properties: {
        code: { type: "string", minLength: 1 },
        message: { type: "string", minLength: 1 },
        details: { type: "array", items: { type: "string" } }
      }
    }
  }
} as const;

export type ErrorEnvelope = {
  error: {
    code: string;
    message: string;
    details?: string[];
  };
};
