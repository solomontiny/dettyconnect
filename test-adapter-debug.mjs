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

// Let's check what the adapter's schema looks like
console.log("Adapter config keys:", Object.keys(adapter.config || {}));
console.log("DB fullSchema keys:", Object.keys(db._?.fullSchema || {}));

// Check the user model in the adapter's schema
const adapterSchema = adapter.config?.schema || db._?.fullSchema;
if (adapterSchema?.user) {
  console.log("\nAdapter user model fields:");
  for (const [key, field] of Object.entries(adapterSchema.user.fields || {})) {
    console.log(`  ${key}:`, field);
  }
}

// Check the default model name for "user"
console.log("\nDefault model name for 'user':", adapter.config?.getDefaultModelName?.("user"));

// Check the default field name for email on user model
console.log(
  "Default field name for email on user:",
  adapter.config?.getDefaultFieldName?.({ model: "user", field: "email" }),
);

// Check getFieldName
console.log(
  "getFieldName for email on user:",
  adapter.config?.getFieldName?.({ model: "user", field: "email" }),
);

// Now let's trace what happens in findOne
const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
});

// Let's manually call the adapter's findOne
async function testAdapterFindOne() {
  console.log("\n--- Testing adapter findOne directly ---");
  try {
    // This is what Better Auth does internally
    const result = await adapter.adapterInstance?.findOne?.({
      model: "user",
      modelKey: "user",
      where: [{ field: "email", operator: "eq", value: "sojirin.solomon@yahoo.com" }],
      select: undefined,
      join: undefined,
    });
    console.log("Adapter findOne result:", result);
  } catch (e) {
    console.error("Adapter findOne error:", e);
  }
}

testAdapterFindOne();
