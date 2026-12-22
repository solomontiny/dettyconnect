import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

// Get the user profile for the test user
const userResult = await db.execute(
  sql`SELECT profile_id FROM user_profile_map WHERE user_id = '5YBjwO8DqGNnKMWMUQTEwSY2xTfnDtap'`,
);
console.log("User profile:", userResult.rows);

if (userResult.rows.length > 0) {
  const profileId = userResult.rows[0].profile_id;
  const eventId = "e9853b01-8896-4cc1-a5bc-f4aed3802889";
  const ticketTypeId = "5a5b1fcb-f532-4cb3-884d-c80f8583afaf";

  const result = await db.execute(sql`
    SELECT * FROM create_order_with_inventory(${profileId}::uuid, ${eventId}::uuid, ${ticketTypeId}::uuid, 1, 'txn_test_123')
  `);
  console.log("Order result:", result.rows);
}
