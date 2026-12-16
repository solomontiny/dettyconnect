import { neon } from '@neondatabase/serverless';
import { hashPassword } from 'better-auth/crypto';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";
const NEW_PASSWORD = "AdminPass123!";

try {
  const passwordHash = await hashPassword(NEW_PASSWORD);
  console.log("Generated hash:", passwordHash);
  
  const user = await sql`SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL}`;
  console.log("User ID:", user[0]?.id);
  
  // Update password in account table
  const result = await sql`
    UPDATE account 
    SET password = ${passwordHash}, updated_at = now()
    WHERE user_id = ${user[0].id}
    AND provider_id = 'email'
    RETURNING id, password
  `;
  
  console.log("Update result:", result);
  
  // Verify
  const accounts = await sql`SELECT password FROM account WHERE user_id = ${user[0].id} AND provider_id = 'email'`;
  console.log("New password hash in DB:", accounts[0]?.password);
  
} catch (error) {
  console.error("Error:", error);
}
