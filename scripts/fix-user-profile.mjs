import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient);

// Get the user profile for the test user
const userResult = await db.execute(
  sql`SELECT id FROM "user" WHERE email = 'test-signup@example.com'`,
);
console.log("User:", userResult.rows);

if (userResult.rows.length > 0) {
  const userId = userResult.rows[0].id;

  // Check if profile exists
  const profileResult = await db.execute(
    sql`SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}`,
  );
  console.log("Profile map:", profileResult.rows);

  if (profileResult.rows.length === 0) {
    // Create profile
    const newProfileResult = await db.execute(
      sql`INSERT INTO profiles (id, full_name) VALUES (gen_random_uuid(), 'Test Signup') RETURNING id`,
    );
    const profileId = newProfileResult.rows[0].id;
    console.log("Created profile:", profileId);

    // Create user_profile_map
    await db.execute(
      sql`INSERT INTO user_profile_map (user_id, profile_id) VALUES (${userId}, ${profileId}) ON CONFLICT (user_id) DO UPDATE SET profile_id = ${profileId}`,
    );
    console.log("Created user_profile_map");

    // Create customer role
    await db.execute(
      sql`INSERT INTO user_roles (user_id, role) VALUES (${profileId}, 'customer') ON CONFLICT (user_id, role) DO NOTHING`,
    );
    console.log("Created customer role");
  }
}
