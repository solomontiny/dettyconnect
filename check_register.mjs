import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();
  
  const res = await client.query(`
    SELECT prosrc FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'register_user_with_profile'
  `);
  console.log("register_user_with_profile function body:");
  console.log(res.rows[0]?.prosrc);
  
  await client.end();
}

test().catch(console.error);