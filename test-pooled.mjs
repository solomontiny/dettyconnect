import { neon } from "@neondatabase/serverless";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

try {
  const tables = await sql`
    SELECT table_name FROM information_schema.tables 
    WHERE table_schema = 'public' 
    ORDER BY table_name
  `;
  console.log("Pooled connection tables:", tables.map((t) => t.table_name).join(", "));

  const adminUser =
    await sql`SELECT id, email, email_verified, name FROM "user" WHERE email = 'sojirin.solomon@yahoo.com'`;
  console.log("Pooled admin user:", adminUser);
} catch (error) {
  console.error("Pooled test failed:", error.message);
}
