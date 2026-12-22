import { Client } from "pg";

const pooledUrl =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function verifyDatabase() {
  try {
    await client.connect();
    console.log("=== DETTYCONNECT DATABASE VERIFICATION ===\n");

    // Check all tables
    const tablesResult = await client.query(`
      SELECT table_name FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `);

    console.log("ALL TABLES:");
    tablesResult.rows.forEach((row) => console.log("  ", row.table_name));

    // Check enums
    const enumsResult = await client.query(`
      SELECT typname FROM pg_type WHERE typtype = 'e' AND typnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
    `);
    console.log("\nENUMS:");
    enumsResult.rows.forEach((row) => console.log("  ", row.typname));

    // Check functions
    const funcsResult = await client.query(`
      SELECT routine_name FROM information_schema.routines 
      WHERE routine_schema = 'public' AND routine_type = 'FUNCTION'
      ORDER BY routine_name
    `);
    console.log("\nFUNCTIONS:");
    funcsResult.rows.forEach((row) => console.log("  ", row.routine_name));

    // Check row counts for key tables
    const keyTables = [
      "user",
      "session",
      "account",
      "verification",
      "profiles",
      "user_roles",
      "organizers",
      "events",
      "ticket_types",
      "orders",
      "tickets",
    ];
    console.log("\nROW COUNTS:");
    for (const table of keyTables) {
      try {
        const countResult = await client.query(`SELECT COUNT(*) FROM public."${table}"`);
        console.log(`  ${table}: ${countResult.rows[0].count}`);
      } catch (e) {
        console.log(`  ${table}: ERROR - ${e.message}`);
      }
    }

    console.log("\n=== VERIFICATION COMPLETE ===");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.end();
  }
}

verifyDatabase().catch(console.error);
