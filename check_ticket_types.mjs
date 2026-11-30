import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();
  
  const res = await client.query(`
    SELECT column_name, data_type FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'ticket_types'
    ORDER BY ordinal_position
  `);
  console.log("ticket_types columns:");
  console.log(res.rows);
  
  // Also check the first create_order_with_inventory function body
  const res2 = await client.query(`
    SELECT prosrc FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'create_order_with_inventory' AND p.oid = 25066
  `);
  console.log("\nFirst create_order_with_inventory function body:");
  console.log(res2.rows[0]?.prosrc);
  
  // Check the second function body
  const res3 = await client.query(`
    SELECT prosrc FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'create_order_with_inventory' AND p.oid = 49240
  `);
  console.log("\nSecond create_order_with_inventory function body:");
  console.log(res3.rows[0]?.prosrc);
  
  await client.end();
}

test().catch(console.error);