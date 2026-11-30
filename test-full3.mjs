// Test the full auth initialization path
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';

// Import the schema from the built output
import { r as schema_exports } from "./.output.build/server/_ssr/schema-vYJwg9sV.mjs";

const sqlClient = neon(process.env.DATABASE_URL);
const db = drizzle(sqlClient, { schema: schema_exports });

async function testAdapter() {
  // Test the custom adapter operations
  const result = await db.select({ test: sql`1` });
  return result;
}

export default {
  async fetch(request, env, ctx) {
    try {
      console.log("Testing database...");
      const result = await testAdapter();
      console.log("Database test result:", result);
      
      return new Response(JSON.stringify({ ok: true, db: result }), {
        headers: { "content-type": "application/json" }
      });
    } catch (error) {
      console.error("Error:", error);
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" }
      });
    }
  }
};
