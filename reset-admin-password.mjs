import { neon } from '@neondatabase/serverless';
import { hashPassword } from 'better-auth/crypto';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";
const NEW_PASSWORD = "AdminPass123!";

try {
  const passwordHash = await hashPassword(NEW_PASSWORD);
  
  // Update password in account table
  const result = await sql`
    UPDATE account 
    SET password = ${passwordHash}, updated_at = now()
    WHERE user_id = (SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL})
    AND provider_id = 'email'
  `;
  
  console.log("Password reset result:", result);
  console.log(`New password for ${ADMIN_EMAIL}: ${NEW_PASSWORD}`);
  
} catch (error) {
  console.error("Error:", error);
}
