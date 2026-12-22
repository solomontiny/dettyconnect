import { Client } from "pg";
const pooledUrl =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function checkFunctions() {
  try {
    await client.connect();
    const funcs = ["create_order_with_inventory", "process_payment_atomic"];
    for (const func of funcs) {
      const res = await client.query(`
        SELECT prosrc FROM pg_proc p
        JOIN pg_namespace n ON p.pronamespace = n.oid
        WHERE n.nspname = 'public' AND p.proname = '${func}'
      `);
      console.log("\n=== " + func + " ===");
      console.log(res.rows[0]?.prosrc);
    }
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.end();
  }
}
checkFunctions().catch(console.error);
