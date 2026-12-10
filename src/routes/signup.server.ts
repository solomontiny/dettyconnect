import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { sql } from "@/lib/db-http";
import { hashPassword } from "better-auth/crypto";

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const email = data.email.trim().toLowerCase();
    const passwordHash = await hashPassword(data.password);
    const sessionToken = crypto.randomUUID();
    const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const verificationToken = crypto.randomUUID();
    const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    if (!sql) throw new Error("Database not configured");

    let rows: Record<string, unknown>[];
    try {
      rows = (await sql`
        SELECT * FROM public.register_user_with_profile(
          ${email},
          ${passwordHash},
          ${data.name.trim()},
          ${sessionToken},
          ${sessionExpiresAt.toISOString()},
          ${verificationToken},
          ${verificationExpiresAt.toISOString()}
        )
      `) as unknown as Record<string, unknown>[];
    } catch (error) {
      const message = error instanceof Error ? error.message : "Registration failed";
      if (/already exists|duplicate|unique/i.test(message)) {
        throw new Error("An account with this email already exists.");
      }
      console.error("[signup] Registration failed:", error);
      throw new Error("We could not create your account. Please try again.");
    }

    const row = rows[0];
    if (!row) throw new Error("Registration failed");

    try {
      const { getAuth } = await import("@/lib/auth");
      const auth = await getAuth(request);
      await auth.api.sendVerificationEmail({
        body: {
          email,
          callbackURL: `${new URL(request.url).origin}/verify-email`,
        },
        headers: request.headers,
      });
    } catch (error) {
      console.error("[signup] Failed to send verification email:", error);
    }

    return {
      user: {
        id: row["user_id"] as string,
        name: data.name.trim(),
        email,
        emailVerified: false,
      },
      session: {
        token: row["session_token"] as string,
        expiresAt: sessionExpiresAt.toISOString(),
      },
      verificationToken: row["verification_token"] as string,
    };
  });
