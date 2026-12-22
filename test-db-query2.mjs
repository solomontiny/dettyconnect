import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

async function testQuery() {
  try {
    const result = await db.query.user.findFirst({
      where: (user, { eq }) => eq(user.email, "sojirin.solomon@yahoo.com"),
      with: {
        accounts: true,
      },
    });
    console.log("Query with join result:", JSON.stringify(result, null, 2));
  } catch (e) {
    console.error("Query error:", e);
  }
}

testQuery();
