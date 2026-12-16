import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './drizzle/schema.ts';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth } from 'better-auth';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const adapter = drizzleAdapter(db, { provider: 'pg', schema });

// Enable debug logging
const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production",
  baseURL: "http://localhost:8080",
  advanced: {
    database: {
      generateId: false
    }
  }
});

async function testLogin() {
  try {
    console.log("Testing login with email: sojirin.solomon@yahoo.com");
    
    // Test the adapter directly
    const userModel = adapter.options?.schema?.user || schema.user;
    console.log("User schema:", userModel);
    
    // Check what fields the adapter expects
    const result = await auth.api.signInEmail({
      body: {
        email: "sojirin.solomon@yahoo.com",
        password: "AdminPass123!",
      },
      headers: new Headers(),
    });
    console.log("Login result:", result);
  } catch (error) {
    console.error("Login error:", error);
    
    // Let's also test the adapter directly
    console.log("\n--- Testing adapter directly ---");
    try {
      const user = await db.query.user.findFirst({
        where: (user, { eq }) => eq(user.email, "sojirin.solomon@yahoo.com"),
      });
      console.log("Direct Drizzle query user:", user);
      
      if (user) {
        const account = await db.query.account.findFirst({
          where: (account, { eq, and }) => and(
            eq(account.userId, user.id),
            eq(account.providerId, "email")
          ),
        });
        console.log("Direct Drizzle query account:", account);
      }
    } catch (e) {
      console.error("Direct query error:", e);
    }
  }
}

testLogin();
