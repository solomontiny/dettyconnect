import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import * as schema from "../drizzle/schema";
import { sendPasswordResetEmail } from "../src/lib/email";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient, { schema });

const adapter = drizzleAdapter(db, { provider: "pg", schema });

const auth = betterAuth({
  database: adapter,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendPasswordResetEmail(user.email, url, user.name);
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
  secret: process.env.BETTER_AUTH_SECRET ?? "dev-secret-change-in-production",
  baseURL: "http://localhost:8089",
});

async function testPasswordReset() {
  console.log("Testing requestPasswordReset...");
  try {
    const result = await auth.api.requestPasswordReset({
      body: {
        email: "signup-verify@example.com",
        redirectTo: "http://localhost:8089/reset-password",
      },
    });
    console.log("requestPasswordReset result:", result);
  } catch (error) {
    console.error("requestPasswordReset error:", error);
  }
}

testPasswordReset();
