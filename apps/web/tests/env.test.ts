import { describe, expect, it } from "vitest";

import { getWebEnv } from "../src/config/env.js";

describe("web env validation", () => {
  it("accepts valid environment variables", () => {
    const env = getWebEnv({
      NEXT_PUBLIC_API_BASE_URL: "http://localhost:4000",
      NODE_ENV: "test"
    });

    expect(env.NEXT_PUBLIC_API_BASE_URL).toBe("http://localhost:4000");
    expect(env.NODE_ENV).toBe("test");
  });

  it("fails with explicit error when required vars are missing", () => {
    expect(() =>
      getWebEnv({
        NODE_ENV: "test"
      })
    ).toThrow(/Invalid web environment configuration/);
  });
});
