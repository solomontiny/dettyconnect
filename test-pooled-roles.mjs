import { neon } from '@neondatabase/serverless';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

try {
  const roles = await sql`
    SELECT ur.role, p.full_name, u.email, u.email_verified
    FROM user_roles ur
    JOIN profiles p ON p.id = ur.user_id
    JOIN user_profile_map upm ON upm.profile_id = p.id
    JOIN "user" u ON u.id = upm.user_id
    WHERE u.email = 'sojirin.solomon@yahoo.com'
  `;
  console.log("Pooled admin roles:", roles);
  
} catch (error) {
  console.error("Pooled roles test failed:", error.message);
}
