import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

const events = await db.execute(sql`SELECT id, name, slug, status FROM events LIMIT 10`);
console.log("Events:", events.rows);

const ticketTypes = await db.execute(
  sql`SELECT id, event_id, name, price_ngn, total_quantity FROM ticket_types LIMIT 10`,
);
console.log("Ticket Types:", ticketTypes.rows);
