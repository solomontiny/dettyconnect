import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

const result = await db.execute(sql`SELECT id, email, name FROM "user" LIMIT 10`);
console.log("Users:", result.rows);
