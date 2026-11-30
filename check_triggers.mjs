import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();
  
  const res = await client.query(`
    SELECT tgname, tgrelid::regclass as table_name, proname as function_name
    FROM pg_trigger t
    JOIN pg_proc p ON t.tgfoid = p.oid
    WHERE tgrelid = '"user"'::regclass
  `);
  console.log("Triggers on user table:");
  console.log(res.rows);
  
  await client.end();
}

test().catch(console.error);