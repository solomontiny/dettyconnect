import { betterAuth, BetterAuthOptions } from "better-auth/minimal";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../../drizzle/schema";
import "dotenv/config";
import { sendPasswordResetEmail, sendVerificationEmail } from "./email";
import { requiresEmailVerification } from "./auth-policy";

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

let db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!db) {
    const env = globalThis.__env__;
    const databaseUrl = env?.["DATABASE_URL"] ?? process.env["DATABASE_URL"];
    if (!databaseUrl) {
      console.error(
        "[Auth] DATABASE_URL not configured. Available env keys:",
        env ? Object.keys(env) : "none",
        "process.env.DATABASE_URL:",
        process.env["DATABASE_URL"] ? "set" : "not set",
      );
      throw new Error("DATABASE_URL not configured");
    }
    const sqlClient = neon(databaseUrl);
    db = drizzle(sqlClient, { schema });
  }
  return db;
}

const authInstances = new Map<string, ReturnType<typeof betterAuth>>();

function getEnv(key: string): string | undefined {
  if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) {
    return globalThis.__env__[key] as string;
  }
  return process.env[key];
}

function getBaseURL(request?: Request): string {
  const envUrl = getEnv("BETTER_AUTH_URL");
  const productionUrl = "https://dettyconnect.scotttinys.workers.dev";

  if (request) {
    const origin = request.headers.get("origin");
    if (origin) {
      try {
        const originUrl = new URL(origin);
        if (originUrl.hostname === "localhost" || originUrl.hostname === "127.0.0.1") {
          return origin;
        }
        if (
          originUrl.hostname.endsWith(".workers.dev") ||
          originUrl.hostname === "dettyconnect.scotttinys.workers.dev"
        ) {
          return originUrl.origin;
        }
      } catch {
        // Ignore origin parsing errors
      }
    }
    const referer = request.headers.get("referer");
    if (referer) {
      try {
        const refererUrl = new URL(referer);
        const refererOrigin = refererUrl.origin;
        if (refererUrl.hostname === "localhost" || refererUrl.hostname === "127.0.0.1") {
          return refererOrigin;
        }
        if (refererUrl.hostname.endsWith(".workers.dev")) return refererOrigin;
      } catch {
        // Ignore referer parsing errors
      }
    }
    // Fallback to host header for localhost requests (e.g., curl, direct API calls)
    const host = request.headers.get("host");
    if (host) {
      try {
        const hostUrl = new URL(`http://${host}`);
        if (hostUrl.hostname === "localhost" || hostUrl.hostname === "127.0.0.1") {
          return hostUrl.origin;
        }
      } catch {
        // Ignore host parsing errors
      }
    }
  }
  return envUrl ?? productionUrl;
}

function createAuthInstance(baseURL: string): ReturnType<typeof betterAuth> {
  const adapter = drizzleAdapter(getDb(), {
    provider: "pg",
    schema,
  });

  const plugins: BetterAuthOptions["plugins"] = [tanstackStartCookies()];

  const betterAuthSecret = getEnv("BETTER_AUTH_SECRET") || "aB3$kL9mQ2xZpW7vR4tY6n";

  if (!betterAuthSecret) throw new Error("BETTER_AUTH_SECRET not configured");

  if (!betterAuthSecret) throw new Error("BETTER_AUTH_SECRET not configured");

  const isDevelopment = getEnv("NODE_ENV") !== "production";

  return betterAuth({
    database: adapter,
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: requiresEmailVerification({
        NODE_ENV: getEnv("NODE_ENV"),
        BETTER_AUTH_URL: getEnv("BETTER_AUTH_URL"),
        ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: getEnv("ALLOW_UNVERIFIED_WORKERS_DEV_TESTING"),
      }),
      sendResetPassword: async ({ user, url }) => {
        const sent = await sendPasswordResetEmail(user.email, url, user.name);
        if (!sent) throw new Error("Password reset email could not be sent");
      },
    },
    emailVerification: {
      sendVerificationEmail: async ({ user, url }) => {
        const sent = await sendVerificationEmail(user.email, url, user.name);
        if (!sent) throw new Error("Verification email could not be sent");
      },
      expiresIn: 60 * 60 * 24,
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
    },
    advanced: {
      useSecureCookies: !isDevelopment,
      defaultCookieAttributes: {
        sameSite: "lax",
        secure: !isDevelopment,
        httpOnly: true,
      },
    },
    trustedOrigins: isDevelopment
      ? [
          "http://localhost:5173",
          "http://127.0.0.1:5173",
          "http://localhost:5174",
          "http://127.0.0.1:5174",
          "http://localhost:5175",
          "http://127.0.0.1:5175",
          "http://localhost:5176",
          "http://127.0.0.1:5176",
          "http://localhost:4000",
          "http://127.0.0.1:4000",
          "http://localhost:8080",
          "http://127.0.0.1:8080",
          "http://localhost:8081",
          "http://127.0.0.1:8081",
          "http://localhost:8082",
          "http://127.0.0.1:8082",
          "http://localhost:8083",
          "http://127.0.0.1:8083",
          "http://localhost:8084",
          "http://127.0.0.1:8084",
          "http://localhost:8085",
          "http://127.0.0.1:8085",
          "http://localhost:8086",
          "http://127.0.0.1:8086",
          "http://localhost:8087",
          "http://127.0.0.1:8087",
          "http://localhost:8088",
          "http://127.0.0.1:8088",
          "http://localhost:8089",
          "http://127.0.0.1:8089",
        ]
      : [baseURL, "https://dettyconnect.scotttinys.workers.dev"],
    secret: betterAuthSecret,
    baseURL,
    plugins,
  } as BetterAuthOptions);
}

export const getAuth = async (request?: Request): Promise<ReturnType<typeof betterAuth>> => {
  const baseURL = getBaseURL(request);
  let authInstance = authInstances.get(baseURL);
  if (authInstance) return authInstance;

  try {
    authInstance = createAuthInstance(baseURL);
    authInstances.set(baseURL, authInstance);
  } catch (error) {
    console.error("[Better Auth] Initialization failed:", error);
    throw error;
  }
  return authInstance;
};

type AuthApi = ReturnType<typeof betterAuth>["api"];

function createAuthProxy() {
  return {
    api: {
      signUpEmail: async (options: Parameters<AuthApi["signUpEmail"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.signUpEmail(options);
      },
      signInEmail: async (options: Parameters<AuthApi["signInEmail"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.signInEmail(options);
      },
      signOut: async (options: Parameters<AuthApi["signOut"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.signOut(options);
      },
      getSession: async (options: Parameters<AuthApi["getSession"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.getSession(options);
      },
      requestPasswordReset: async (options: Parameters<AuthApi["requestPasswordReset"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.requestPasswordReset(options);
      },
      resetPassword: async (options: Parameters<AuthApi["resetPassword"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.resetPassword(options);
      },
      verifyEmail: async (options: Parameters<AuthApi["verifyEmail"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.verifyEmail(options);
      },
      sendVerificationEmail: async (options: Parameters<AuthApi["sendVerificationEmail"]>[0], request?: Request) => {
        const authInstance = await getAuth(request);
        return authInstance.api.sendVerificationEmail(options);
      },
    },
  };
}

export const auth = createAuthProxy();