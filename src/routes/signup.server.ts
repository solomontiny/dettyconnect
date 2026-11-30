import { createServerFn } from "@tanstack/react-start";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { hashPassword } from "better-auth/crypto";
import { getAuth } from "@/lib/auth";

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    if (!db) throw new Error("Database not configured");

    const passwordHash = await hashPassword(data.password);
    const sessionToken = crypto.randomUUID();
    const verificationToken = crypto.randomUUID();
    const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const result = await db.execute(sql`
      SELECT * FROM register_user_with_profile(
        ${data.email},
        ${passwordHash},
        ${data.name},
        ${sessionToken},
        ${sessionExpiresAt.toISOString()},
        ${verificationToken},
        ${verificationExpiresAt.toISOString()}
      )
    `);

    if (!result.rows[0]) {
      throw new Error("Registration failed");
    }

    const row = result.rows[0] as Record<string, unknown>;
    const userId = row["user_id"] as string;
    const profileId = row["profile_id"] as string;
    const returnedSessionToken = row["session_token"] as string;
    const returnedVerificationToken = row["verification_token"] as string;

    // Get Better Auth secret for cookie signing
    const auth = await getAuth();
    const authInstance = auth as any;
    const secret = authInstance.options?.secret ?? process.env["BETTER_AUTH_SECRET"] ?? "";
    
    // Sign the session token for cookie (HMAC-SHA256)
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(returnedSessionToken));
    const signedValue = `${returnedSessionToken}.${Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, "0")).join("")}`;

    // Determine cookie prefix based on environment
    const isProduction = (process.env as Record<string, unknown>)["NODE_ENV"] === "production";
    const cookiePrefix = isProduction ? "__Secure-" : "";
    const cookieName = `${cookiePrefix}better-auth.session_token`;

    // Set cookie with proper attributes
    const cookieValue = `${cookieName}=${signedValue}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 24 * 60 * 60}${isProduction ? "; Secure" : ""}`;

    return {
      user: {
        id: userId,
        name: data.name,
        email: data.email,
        emailVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      session: {
        id: crypto.randomUUID(),
        token: returnedSessionToken,
        expiresAt: sessionExpiresAt,
        userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      verificationToken: returnedVerificationToken,
      profileId,
      setCookie: cookieValue,
    };
  });