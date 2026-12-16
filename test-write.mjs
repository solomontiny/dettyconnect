import { neon } from '@neondatabase/serverless';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

try {
  // Test if we can write
  await sql`CREATE TEMP TABLE test_write (id int)`;
  console.log("Write test passed");
  
  // Clean up
  await sql`DROP TABLE test_write`;
  console.log("Cleanup passed");
} catch (error) {
  console.error("Write test failed:", error.message);
}
