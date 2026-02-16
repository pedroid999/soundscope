import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { describe, expect, it } from "vitest";

import {
  authMeResponseSchema,
  errorEnvelopeSchema,
  healthResponseSchema,
  sessionUserSchema
} from "../src/index.js";

describe("shared schemas", () => {
  const AjvCtor = Ajv as unknown as new (options?: Record<string, unknown>) => {
    compile: (schema: object) => unknown;
  };
  const ajv = new AjvCtor({ allErrors: true, strict: true });
  const addFormatsFn = addFormats as unknown as (instance: unknown) => void;
  addFormatsFn(ajv);

  it("compiles ErrorEnvelope schema", () => {
    expect(() => ajv.compile(errorEnvelopeSchema)).not.toThrow();
  });

  it("compiles HealthResponse schema", () => {
    expect(() => ajv.compile(healthResponseSchema)).not.toThrow();
  });

  it("compiles SessionUser schema", () => {
    expect(() => ajv.compile(sessionUserSchema)).not.toThrow();
  });

  it("compiles AuthMeResponse schema", () => {
    expect(() => ajv.compile(authMeResponseSchema)).not.toThrow();
  });
});
