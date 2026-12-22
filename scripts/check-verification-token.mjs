import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

const result = await db.execute(
  sql`SELECT * FROM verification WHERE identifier = 'verify-test@example.com' ORDER BY created_at DESC LIMIT 5`,
);
console.log("Verification tokens:", result.rows);
