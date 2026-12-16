import { neon } from '@neondatabase/serverless';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './drizzle/schema.ts';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

// Simulate the globalThis.__env__ that the server sets
globalThis.__env__ = {
  DATABASE_URL,
  BETTER_AUTH_SECRET: "dev-secret-change-in-production",
  BETTER_AUTH_URL: "http://localhost:8080",
  NODE_ENV: "development",
  ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: "true",
};

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
});

async function test() {
  try {
    console.log("Auth adapter:", auth.adapter ? "exists" : "undefined");
    
    // Test signInEmail
    const result = await auth.api.signInEmail({
      body: {
        email: "sojirin.solomon@yahoo.com",
        password: "AdminPass123!",
      },
      headers: new Headers(),
    });
    console.log("Login result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

test();
