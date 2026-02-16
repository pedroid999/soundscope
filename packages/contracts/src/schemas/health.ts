export const healthResponseSchema = {
  $id: "HealthResponse",
  type: "object",
  additionalProperties: false,
  required: ["status", "uptimeSeconds", "service", "timestamp"],
  properties: {
    status: {
      type: "string",
      enum: ["ok"]
    },
    uptimeSeconds: {
      type: "number",
      minimum: 0
    },
    service: {
      type: "string",
      minLength: 1
    },
    timestamp: {
      type: "string",
      format: "date-time"
    }
  }
} as const;

export type HealthResponse = {
  status: "ok";
  uptimeSeconds: number;
  service: string;
  timestamp: string;
};
