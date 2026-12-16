import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './drizzle/schema.ts';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth } from 'better-auth';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const adapter = drizzleAdapter(db, { provider: 'pg', schema });

// Create auth with the adapter - this will initialize the adapter
const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
});

// Now let's trace what happens in findOne by calling the internal adapter
async function testAdapterFindOne() {
  console.log("\n--- Testing adapter findOne directly ---");
  
  // Get the internal adapter instance
  const internalAdapter = auth.adapter;
  console.log("Internal adapter methods:", Object.keys(internalAdapter));
  
  if (internalAdapter.findOne) {
    try {
      const result = await internalAdapter.findOne({
        model: "user",
        where: [
          { field: "email", operator: "eq", value: "sojirin.solomon@yahoo.com" }
        ],
        select: undefined,
      });
      console.log("Internal adapter findOne result:", result);
    } catch (e) {
      console.error("Internal adapter findOne error:", e);
    }
  }
}

testAdapterFindOne();
