import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const sqlClient = neon(
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
);
const db = drizzle(sqlClient);

async function test() {
  try {
    const result = await db.execute(sql`
      SELECT starts_at, updated_at FROM events WHERE slug = 'test-event'
    `);

    if (result.rows[0]) {
      const row = result.rows[0];
      console.log(
        "starts_at:",
        row.starts_at,
        typeof row.starts_at,
        row.starts_at.constructor.name,
      );
      console.log(
        "updated_at:",
        row.updated_at,
        typeof row.updated_at,
        row.updated_at.constructor.name,
      );
    }
  } catch (e) {
    console.log("Error:", e.message);
  }
}

test();
