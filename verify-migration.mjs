import { neon } from "@neondatabase/serverless";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

try {
  // Check tables
  const tables = await sql`
    SELECT table_name FROM information_schema.tables 
    WHERE table_schema = 'public' 
    ORDER BY table_name
  `;
  console.log("Tables:", tables.map((t) => t.table_name).join(", "));

  // Check admin user
  const adminUser =
    await sql`SELECT id, email, email_verified, name FROM "user" WHERE email = 'sojirin.solomon@yahoo.com'`;
  console.log("Admin user:", adminUser);

  // Check user_roles
  const roles = await sql`
    SELECT ur.role, p.full_name, u.email
    FROM user_roles ur
    JOIN profiles p ON p.id = ur.user_id
    JOIN user_profile_map upm ON upm.profile_id = p.id
    JOIN "user" u ON u.id = upm.user_id
    WHERE u.email = 'sojirin.solomon@yahoo.com'
  `;
  console.log("Admin roles:", roles);
} catch (error) {
  console.error("Verification failed:", error.message);
}
