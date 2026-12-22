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

// Create auth with debug logs
const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
  debugLogs: {
    findOne: true,
    create: true,
    update: true,
    findMany: true,
  },
});

// Get the context
const ctx = await auth.$context;

console.log("--- Testing internal adapter findUserByEmail directly ---");
const userRecord = await ctx.internalAdapter.findUserByEmail("sojirin.solomon@yahoo.com", {
  includeAccounts: true,
});
console.log("User record:", userRecord);

if (userRecord) {
  const credentialAccount = userRecord.accounts.find(
    (account) => account.providerId === "credential" && account.accountId === userRecord.user.id,
  );
  console.log("Credential account:", credentialAccount);

  if (credentialAccount) {
    console.log("Password hash:", credentialAccount.password);

    // Test password verification
    const isValid = await ctx.password.verify({
      hash: credentialAccount.password,
      password: "AdminPass123!",
    });
    console.log("Password valid:", isValid);
  }
}
