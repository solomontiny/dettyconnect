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

// Test the internal adapter's findUserByEmail
async function testInternalAdapter() {
  console.log("--- Testing internal adapter findUserByEmail ---");
  try {
    const result = await auth.$context.then((ctx) =>
      ctx.internalAdapter.findUserByEmail("sojirin.solomon@yahoo.com", { includeAccounts: true }),
    );
    console.log("Internal adapter result:", JSON.stringify(result, null, 2));
  } catch (e) {
    console.error("Internal adapter error:", e);
  }
}

testInternalAdapter();
