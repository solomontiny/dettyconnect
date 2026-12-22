import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";
import { eq } from "drizzle-orm";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const adapter = drizzleAdapter(db, { provider: "pg", schema });

async function test() {
  try {
    // Test the adapter's getUserByEmail method
    const user = await adapter.getUserByEmail("sojirin.solomon@yahoo.com");
    console.log("Adapter getUserByEmail:", user);

    // Test getAccountByProviderId
    if (user) {
      const account = await adapter.getAccountByProviderId(
        user.id,
        "email",
        "sojirin.solomon@yahoo.com",
      );
      console.log("Adapter getAccountByProviderId:", account);
    }
  } catch (error) {
    console.error("Adapter error:", error);
  }
}

test();
