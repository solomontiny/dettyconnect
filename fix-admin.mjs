import { neon } from '@neondatabase/serverless';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";

try {
  // Find the user by email
  const userResult = await sql`SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL}`;
  
  if (userResult.length === 0) {
    console.log(`User ${ADMIN_EMAIL} not found.`);
    process.exit(1);
  }

  const userId = userResult[0].id;
  console.log(`Found user: ${userId}`);

  // Find the profile for this user
  const profileResult = await sql`SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}`;

  let profileId;
  if (profileResult.length === 0) {
    console.log("No profile found for user. Creating profile...");
    const newProfileResult = await sql`INSERT INTO profiles (id, full_name) VALUES (gen_random_uuid(), 'Admin User') RETURNING id`;
    profileId = newProfileResult[0].id;
    
    await sql`INSERT INTO user_profile_map (user_id, profile_id) VALUES (${userId}, ${profileId}) ON CONFLICT (user_id) DO UPDATE SET profile_id = ${profileId}`;
    
    // Assign admin role
    await sql`INSERT INTO user_roles (user_id, role) VALUES (${profileId}, 'admin') ON CONFLICT (user_id, role) DO NOTHING`;
    console.log("Admin role assigned to new profile");
  } else {
    profileId = profileResult[0].profile_id;
    console.log(`Found profile: ${profileId}`);
    
    // Assign admin role
    await sql`INSERT INTO user_roles (user_id, role) VALUES (${profileId}, 'admin') ON CONFLICT (user_id, role) DO NOTHING`;
    console.log("Admin role assigned");
  }
  
  // Update user to be email verified
  await sql`UPDATE "user" SET email_verified = true WHERE id = ${userId}`;
  console.log("User email verified");

  // Verify
  const verifyResult = await sql`
    SELECT ur.role, p.full_name, u.email, u.email_verified
    FROM user_roles ur
    JOIN profiles p ON p.id = ur.user_id
    JOIN user_profile_map upm ON upm.profile_id = p.id
    JOIN "user" u ON u.id = upm.user_id
    WHERE u.email = ${ADMIN_EMAIL}
  `;
  
  console.log("Verification:", verifyResult);
  console.log("Admin setup complete!");
} catch (error) {
  console.error("Error:", error);
  process.exit(1);
}
