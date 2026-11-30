import { betterAuth, BetterAuthOptions } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../../drizzle/schema";

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

let db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!db) {
    const env = globalThis.__env__;
    const databaseUrl = env?.["DATABASE_URL"];
    if (!databaseUrl) throw new Error("DATABASE_URL not configured");
    const sqlClient = neon(databaseUrl);
    db = drizzle(sqlClient, { schema });
  }
  return db;
}

let authInstance: ReturnType<typeof betterAuth> | null = null;

function getEnv(key: string): string | undefined {
  if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) {
    return globalThis.__env__[key] as string;
  }
  return process.env[key];
}

export const getAuth = async () => {
  if (authInstance) return authInstance;

  const adapter = drizzleAdapter(getDb(), {
    provider: "pg",
    schema,
  });

  const plugins: BetterAuthOptions["plugins"] = [];

  const betterAuthUrl = getEnv("BETTER_AUTH_URL");
  const betterAuthSecret = getEnv("BETTER_AUTH_SECRET");

  if (!betterAuthUrl) throw new Error("BETTER_AUTH_URL not configured");
  if (!betterAuthSecret) throw new Error("BETTER_AUTH_SECRET not configured");

  authInstance = betterAuth({
    database: adapter,
emailAndPassword: {
    enabled: true,
    requireEmailVerification: getEnv("NODE_ENV") === "production",
  },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
    },
    trustedOrigins: ["http://localhost:5173", betterAuthUrl],
    secret: betterAuthSecret,
    baseURL: betterAuthUrl,
    plugins,
  } as BetterAuthOptions);

  return authInstance;
};

type AuthApi = ReturnType<typeof betterAuth>["api"];

export const auth = {
  api: {
    signUpEmail: async (options: Parameters<AuthApi["signUpEmail"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.signUpEmail(options);
    },
    signInEmail: async (options: Parameters<AuthApi["signInEmail"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.signInEmail(options);
    },
    signOut: async (options: Parameters<AuthApi["signOut"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.signOut(options);
    },
    getSession: async (options: Parameters<AuthApi["getSession"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.getSession(options);
    },
    requestPasswordReset: async (options: Parameters<AuthApi["requestPasswordReset"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.requestPasswordReset(options);
    },
    resetPassword: async (options: Parameters<AuthApi["resetPassword"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.resetPassword(options);
    },
    verifyEmail: async (options: Parameters<AuthApi["verifyEmail"]>[0]) => {
      const authInstance = await getAuth();
      return authInstance.api.verifyEmail(options);
    },
  },
};
