import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import * as schema from "../drizzle/schema";
import { sendVerificationEmail } from "../src/lib/email";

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
  baseURL: "http://localhost:8087",
});

async function testSendVerificationEmail() {
  console.log("Testing sendVerificationEmail...");
  try {
    const result = await auth.api.sendVerificationEmail({
      body: {
        email: "verify-test2@example.com",
        callbackURL: "http://localhost:8087/verify-email",
      },
    });
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

testSendVerificationEmail();
