import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const adapter = drizzleAdapter(db, { provider: "pg", schema });

// Create auth with the adapter
const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
});

console.log("Auth object keys:", Object.keys(auth));

// Let's enable debug logs
const authWithDebug = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
  advanced: {
    database: {
      generateId: false,
    },
    debugLogs: {
      findOne: true,
      create: true,
      update: true,
    },
  },
});

console.log("Auth with debug keys:", Object.keys(authWithDebug));

async function testLogin() {
  try {
    console.log("\n--- Testing login with debug ---");
    const result = await authWithDebug.api.signInEmail({
      body: {
        email: "sojirin.solomon@yahoo.com",
        password: "AdminPass123!",
      },
      headers: new Headers(),
    });
    console.log("Login result:", result);
  } catch (error) {
    console.error("Login error:", error);
  }
}

testLogin();
