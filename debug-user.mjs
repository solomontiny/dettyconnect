import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";
import { eq } from "drizzle-orm";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

async function debug() {
  try {
    // Check user table
    const users = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.email, "sojirin.solomon@yahoo.com"));
    console.log("Users from drizzle:", users);

    // Check account table
    if (users.length > 0) {
      const accounts = await db
        .select()
        .from(schema.account)
        .where(eq(schema.account.userId, users[0].id));
      console.log("Accounts from drizzle:", accounts);
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

debug();
