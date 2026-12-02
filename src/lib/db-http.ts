import { drizzle, NeonHttpDatabase } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../../drizzle/schema";

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

let dbInstance: NeonHttpDatabase<typeof schema> | null = null;
let sqlClientInstance: ReturnType<typeof neon> | null = null;

function getDatabaseUrl(): string | undefined {
  const env = globalThis.__env__;
  if (typeof globalThis !== "undefined" && env?.["DATABASE_URL"]) {
    return env["DATABASE_URL"] as string;
  }
  return process.env["DATABASE_URL"];
}

function ensureDbInitialized(): NeonHttpDatabase<typeof schema> | null {
  if (dbInstance) return dbInstance;
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    console.error("[DB] DATABASE_URL not configured. Available env keys:", globalThis.__env__ ? Object.keys(globalThis.__env__) : "none");
    return null;
  }
  sqlClientInstance = neon(databaseUrl);
  dbInstance = drizzle(sqlClientInstance, { schema });
  return dbInstance;
}

export const db = new Proxy({} as NeonHttpDatabase<typeof schema>, {
  get(_target, prop) {
    const initialized = ensureDbInitialized();
    if (!initialized) {
      throw new Error("DATABASE_URL not configured. Set it in your environment variables.");
    }
    return (initialized as any)[prop];
  },
});

export const sql = new Proxy({} as ReturnType<typeof neon>, {
  get(_target, prop) {
    if (!sqlClientInstance) {
      const databaseUrl = getDatabaseUrl();
      if (!databaseUrl) {
        throw new Error("DATABASE_URL not configured. Set it in your environment variables.");
      }
      sqlClientInstance = neon(databaseUrl);
    }
    return (sqlClientInstance as any)[prop];
  },
});
