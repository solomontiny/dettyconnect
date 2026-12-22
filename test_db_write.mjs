import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

async function test() {
  try {
    const result = await sql`CREATE TABLE test_table (id int)`;
    console.log("Test table created:", result);
  } catch (e) {
    console.error("Error:", e.message);
  }

  try {
    const tables =
      await sql`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename = 'test_table'`;
    console.log("Tables:", tables);
  } catch (e) {
    console.error("Error checking tables:", e.message);
  }
}

test();
