import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import * as schema from "../drizzle/schema";
import { SignJWT } from "jose";
import { sql } from "drizzle-orm";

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
      await sendVerificationEmail(user.email, url, user.name);
    },
    expiresIn: 60 * 60 * 24,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  secret,
  baseURL: "http://localhost:8089",
});

async function testVerifyEmail() {
  // Get user ID
  const userResult = await db.execute(
    sql`SELECT id FROM "user" WHERE email = 'signup-verify@example.com'`,
  );
  const userId = userResult.rows[0]?.id;
  console.log("User ID:", userId);

  if (!userId) {
    console.error("User not found");
    return;
  }

  // Create a test JWT token
  const token = await new SignJWT({
    email: "signup-verify@example.com",
    userId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(new TextEncoder().encode(secret));

  console.log("Test token:", token);

  // Test verifyEmail API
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
