import { describe, expect, it } from "vitest";
import {
  DETTYCONNECT_WORKERS_DEV_URL,
  isWorkersDevTestingMode,
  requiresEmailVerification,
} from "@/lib/auth-policy";

describe("email verification policy", () => {
  it("allows the explicit workers.dev production test override only on its configured origin", () => {
    const env = {
      NODE_ENV: "production",
      BETTER_AUTH_URL: DETTYCONNECT_WORKERS_DEV_URL,
      ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: "true",
    };

    expect(isWorkersDevTestingMode(env, DETTYCONNECT_WORKERS_DEV_URL)).toBe(true);
    expect(requiresEmailVerification(env, DETTYCONNECT_WORKERS_DEV_URL)).toBe(false);
    expect(isWorkersDevTestingMode(env, "https://dettyconnect.example.com")).toBe(false);
    expect(requiresEmailVerification(env, "https://dettyconnect.example.com")).toBe(true);
  });

  it("keeps verification required in production unless the exact test override is enabled", () => {
    expect(
      requiresEmailVerification({
        NODE_ENV: "production",
        BETTER_AUTH_URL: DETTYCONNECT_WORKERS_DEV_URL,
      }),
    ).toBe(true);
  });

  it("does not enable the production testing override in development", () => {
    expect(
      isWorkersDevTestingMode({
        NODE_ENV: "development",
        BETTER_AUTH_URL: DETTYCONNECT_WORKERS_DEV_URL,
        ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: "true",
      }),
    ).toBe(false);
    expect(requiresEmailVerification({ NODE_ENV: "development" })).toBe(false);
  });
});
