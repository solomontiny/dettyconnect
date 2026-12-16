import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './drizzle/schema.ts';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth } from 'better-auth';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

const adapter = drizzleAdapter(db, { provider: 'pg', schema });

const auth = betterAuth({
  database: adapter,
  emailAndPassword: { enabled: true },
  secret: "dev-secret-change-in-production-must-be-32-chars-minimum",
  baseURL: "http://localhost:8080",
});

async function testCustomerSignup() {
  const testEmail = `test-customer-${Date.now()}@example.com`;
  const testPassword = "TestPass123!";
  
  try {
    console.log("Testing customer signup...");
    const signUpResult = await auth.api.signUpEmail({
      body: {
        email: testEmail,
        password: testPassword,
        name: "Test Customer",
      },
      headers: new Headers(),
    });
    console.log("Signup result:", signUpResult);
    
    if (signUpResult.user) {
      console.log("\nTesting customer login...");
      const loginResult = await auth.api.signInEmail({
        body: {
          email: testEmail,
          password: testPassword,
        },
        headers: new Headers(),
      });
      console.log("Login result:", loginResult);
      
      // Test session retrieval using the cookie format
      console.log("\nTesting session retrieval with cookie...");
      const sessionResult = await auth.api.getSession({
        headers: new Headers({ cookie: `better-auth.session_token=${loginResult.token}` }),
      });
      console.log("Session result:", sessionResult);
      
      // Test sign out
      console.log("\nTesting sign out...");
      const signOutResult = await auth.api.signOut({
        headers: new Headers({ cookie: `better-auth.session_token=${loginResult.token}` }),
      });
      console.log("Sign out result:", signOutResult);
      
      // Verify session is invalidated
      console.log("\nTesting session after sign out...");
      const sessionAfterSignOut = await auth.api.getSession({
        headers: new Headers({ cookie: `better-auth.session_token=${loginResult.token}` }),
      });
      console.log("Session after sign out:", sessionAfterSignOut);
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

testCustomerSignup();
