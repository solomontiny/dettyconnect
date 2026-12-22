import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import * as schema from "../drizzle/schema";
import { SignJWT } from "jose";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient, { schema });

const adapter = drizzleAdapter(db, { provider: "pg", schema });

const secret = process.env.BETTER_AUTH_SECRET ?? "dev-secret-change-in-production";

const auth = betterAuth({
  database: adapter,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      console.log("sendResetPassword:", user.email, url);
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      console.log("sendVerificationEmail:", user.email, url);
    },
    expiresIn: 60 * 60 * 24,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  secret,
  baseURL: "http://localhost:8087",
});

async function testVerifyEmail() {
  // Create a test JWT token
  const token = await new SignJWT({
    email: "verify-test2@example.com",
    userId: "Fz6IupMu6boESjXPY5cVhsg5cszZWQE2",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(new TextEncoder().encode(secret));

  console.log("Test token:", token);

  // Test verifyEmail API - token should be in query
  try {
    const result = await auth.api.verifyEmail({
      query: { token },
    });
    console.log("verifyEmail result:", result);
  } catch (error) {
    console.error("verifyEmail error:", error);
  }
}

testVerifyEmail();
