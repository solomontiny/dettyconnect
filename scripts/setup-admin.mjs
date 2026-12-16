// Script to assign admin role to a specific user
// Run with: npx tsx --env-file=.env scripts/setup-admin.mjs

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../drizzle/schema.ts";
import { sql } from "drizzle-orm";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient, { schema });

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";

async function setupAdmin() {
  try {
    // Find the user by email
    const userResult = await db.execute(sql`
      SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL}
    `);

    if (userResult.rows.length === 0) {
      console.log(`User ${ADMIN_EMAIL} not found. They need to sign up first.`);
      return;
    }

    const userId = userResult.rows[0].id;
    console.log(`Found user: ${userId}`);

    // Find the profile for this user
    const profileResult = await db.execute(sql`
      SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
    `);

    if (profileResult.rows.length === 0) {
      console.log("No profile found for user. Creating profile...");
      const newProfileResult = await db.execute(sql`
        INSERT INTO profiles (id, full_name) VALUES (gen_random_uuid(), 'Admin User') RETURNING id
      `);
      const profileId = newProfileResult.rows[0].id;
      
      await db.execute(sql`
        INSERT INTO user_profile_map (user_id, profile_id) VALUES (${userId}, ${profileId})
        ON CONFLICT (user_id) DO UPDATE SET profile_id = ${profileId}
      `);
      
      // Assign admin role
      await db.execute(sql`
        INSERT INTO user_roles (user_id, role) VALUES (${profileId}, 'admin')
        ON CONFLICT (user_id, role) DO NOTHING
      `);
      console.log("Admin role assigned to new profile");
    } else {
      const profileId = profileResult.rows[0].profile_id;
      console.log(`Found profile: ${profileId}`);
      
      // Assign admin role
      await db.execute(sql`
        INSERT INTO user_roles (user_id, role) VALUES (${profileId}, 'admin')
        ON CONFLICT (user_id, role) DO NOTHING
      `);
      console.log("Admin role assigned");
    }

    // Verify
    const verifyResult = await db.execute(sql`
      SELECT ur.role, p.full_name, u.email
      FROM user_roles ur
      JOIN profiles p ON p.id = ur.user_id
      JOIN user_profile_map upm ON upm.profile_id = p.id
      JOIN "user" u ON u.id = upm.user_id
      WHERE u.email = ${ADMIN_EMAIL}
    `);
    
    console.log("Verification:", verifyResult.rows);
    console.log("Admin setup complete!");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

setupAdmin();