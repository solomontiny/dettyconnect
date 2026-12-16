import { neon } from '@neondatabase/serverless';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const ADMIN_EMAIL = "sojirin.solomon@yahoo.com";

try {
  const user = await sql`SELECT id FROM "user" WHERE email = ${ADMIN_EMAIL}`;
  console.log("User:", user);
  
  if (user.length > 0) {
    const accounts = await sql`SELECT * FROM account WHERE user_id = ${user[0].id}`;
    console.log("Accounts:", accounts);
  }
  
} catch (error) {
  console.error("Error:", error);
}
