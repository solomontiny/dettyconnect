import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import * as schema from "../drizzle/schema";

const databaseUrl = process.env.DATABASE_URL;
const sqlClient = neon(databaseUrl);
const db = drizzle(sqlClient, { schema });

const adapter = drizzleAdapter(db, { provider: "pg", schema });

const auth = betterAuth({
  database: adapter,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    sendResetPassword: async ({ user, url }) => {
      console.log("sendResetPassword called for:", user.email, url);
    },
    sendVerificationEmail: async ({ user, url }) => {
      console.log("sendVerificationEmail called for:", user.email, url);
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  secret: process.env.BETTER_AUTH_SECRET ?? "dev-secret-change-in-production",
  baseURL: "http://localhost:8084",
});

async function testResetPassword() {
  const token = "t4gxmzCCJVuZ2dLibNlfGO2b"; // from previous test
  console.log("Testing resetPassword with token:", token);
  try {
    const result = await auth.api.resetPassword({
      body: {
        token,
        newPassword: "newpassword123",
      },
    });
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

testResetPassword();
