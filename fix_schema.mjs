import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function fixSchema() {
  await client.connect();
  
  try {
    // 1. Add missing columns to ticket_types
    console.log("Adding reserved_quantity and sold_quantity to ticket_types...");
    await client.query(`
      ALTER TABLE public.ticket_types 
      ADD COLUMN IF NOT EXISTS reserved_quantity integer NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS sold_quantity integer NOT NULL DEFAULT 0
    `);
    console.log("Done.");
    
    // 2. Add created_at to profiles
    console.log("Adding created_at to profiles...");
    await client.query(`
      ALTER TABLE public.profiles 
      ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now()
    `);
    console.log("Done.");
    
    // 3. Drop the first (old) create_order_with_inventory function
    console.log("Dropping old create_order_with_inventory function (oid 25066)...");
    await client.query(`
      DROP FUNCTION IF EXISTS public.create_order_with_inventory(uuid, uuid, uuid, integer)
    `);
    console.log("Done.");
    
    // 4. Verify the second function still exists
    const res = await client.query(`
      SELECT p.oid, p.proname, pg_get_function_arguments(p.oid) as args, pg_get_function_result(p.oid) as return_type
      FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      WHERE n.nspname = 'public' AND p.proname = 'create_order_with_inventory'
      ORDER BY p.oid
    `);
    console.log("Remaining create_order_with_inventory functions:");
    console.log(res.rows);
    
    // 5. Check handle_new_better_auth_user function
    const res2 = await client.query(`
      SELECT prosrc FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      WHERE n.nspname = 'public' AND p.proname = 'handle_new_better_auth_user'
    `);
    console.log("\nhandle_new_better_auth_user function body:");
    console.log(res2.rows[0]?.prosrc);
    
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.end();
  }
}

fixSchema();