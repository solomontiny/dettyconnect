import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();
  
  // Check duplicate functions
  const res = await client.query(`
    SELECT p.oid, p.proname, pg_get_function_arguments(p.oid) as args, pg_get_function_result(p.oid) as return_type
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'create_order_with_inventory'
    ORDER BY p.oid
  `);
  console.log("Duplicate create_order_with_inventory functions:");
  console.log(res.rows);
  
  // Check register_user_with_profile
  const res2 = await client.query(`
    SELECT p.oid, p.proname, pg_get_function_arguments(p.oid) as args, pg_get_function_result(p.oid) as return_type
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'register_user_with_profile'
  `);
  console.log("\nregister_user_with_profile:");
  console.log(res2.rows);
  
  // Check process_payment_atomic
  const res3 = await client.query(`
    SELECT p.oid, p.proname, pg_get_function_arguments(p.oid) as args, pg_get_function_result(p.oid) as return_type
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public' AND p.proname = 'process_payment_atomic'
  `);
  console.log("\nprocess_payment_atomic:");
  console.log(res3.rows);
  
  await client.end();
}

test().catch(console.error);