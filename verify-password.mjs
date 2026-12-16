import { neon } from '@neondatabase/serverless';
import { hashPassword } from 'better-auth/crypto';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";
const TEST_PASSWORD = "AdminPass123!";

try {
  const user = await sql`SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL}`;
  console.log("User:", user);
  
  if (user.length > 0) {
    const accounts = await sql`SELECT password FROM account WHERE user_id = ${user[0].id} AND provider_id = 'email'`;
    console.log("Current password hash:", accounts[0]?.password);
    
    const newHash = await hashPassword(TEST_PASSWORD);
    console.log("New hash from hashPassword:", newHash);
  }
  
} catch (error) {
  console.error("Error:", error);
}
