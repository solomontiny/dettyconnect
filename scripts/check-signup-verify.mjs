import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

const userResult = await db.execute(
  sql`SELECT id, email, email_verified, name FROM "user" WHERE email = 'signup-verify@example.com'`,
);
console.log("User:", userResult.rows);

const verificationResult = await db.execute(
  sql`SELECT * FROM verification WHERE identifier = 'signup-verify@example.com' ORDER BY created_at DESC LIMIT 5`,
);
console.log("Verification tokens:", verificationResult.rows);
