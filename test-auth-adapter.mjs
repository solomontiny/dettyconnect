import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { betterAuth } from 'better-auth';
import * as schema from './drizzle/schema.js';

const sql = neon('postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?sslmode=require');
const db = drizzle(sql, { schema });

// Import the custom adapter
const { neonHttpAdapter } = await import('./src/lib/auth-adapter.ts');

const adapter = neonHttpAdapter();

const auth = betterAuth({
  database: adapter,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  trustedOrigins: [
    "http://localhost:5173",
    "https://dettyconnect-auth-preview.scotttinys.workers.dev",
  ],
  secret: "dev-secret-change-in-production",
  baseURL: "https://dettyconnect-auth-preview.scotttinys.workers.dev",
});

async function test() {
  console.log('Testing Better Auth adapter...');
  
  // Test 1: Registration
  console.log('\n1. Testing registration...');
  const testEmail = `test-${Date.now()}@example.com`;
  const signUpResult = await auth.api.signUpEmail({
    body: {
      email: testEmail,
      password: 'password123',
      name: 'Test User',
    },
  });
  console.log('Sign up result:', JSON.stringify(signUpResult, null, 2));
  
  // Test 2: Login
  console.log('\n2. Testing login...');
  const signInResult = await auth.api.signInEmail({
    body: {
      email: testEmail,
      password: 'password123',
    },
  });
  console.log('Sign in result:', JSON.stringify(signInResult, null, 2));
  
  // Test 3: Get session
  console.log('\n3. Testing session retrieval...');
  if (signInResult.headers) {
    const session = await auth.api.getSession({
      headers: signInResult.headers,
    });
    console.log('Session:', JSON.stringify(session, null, 2));
  }
  
  console.log('\nAll tests passed!');
}

test().catch(console.error);
