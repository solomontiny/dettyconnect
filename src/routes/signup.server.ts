import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { sql } from "@/lib/db-http";
import { hashPassword } from "better-auth/crypto";
import { requiresEmailVerification } from "@/lib/auth-policy";

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

function getEnv(key: string): string | undefined {
  return globalThis.__env__?.[key] ?? process.env[key];
}

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const email = data.email.trim().toLowerCase();
    const passwordHash = await hashPassword(data.password);
    const sessionToken = crypto.randomUUID();
    // This legacy registration function requires a session row. The user must log in
    // through Better Auth to receive a real session, so expire this unused row now.
    const sessionExpiresAt = new Date(Date.now() - 1000);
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

    const emailVerificationRequired = requiresEmailVerification(
      {
        NODE_ENV: getEnv("NODE_ENV"),
        BETTER_AUTH_URL: getEnv("BETTER_AUTH_URL"),
        ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: getEnv("ALLOW_UNVERIFIED_WORKERS_DEV_TESTING"),
      },
      new URL(request.url).origin,
    );
    let verificationEmailSent = false;

    if (emailVerificationRequired) {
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
        verificationEmailSent = true;
      } catch (error) {
        console.error("[signup] Verification email could not be sent:", error);
      }
    }

    return {
      user: {
        id: row["user_id"] as string,
        name: data.name.trim(),
        email,
        emailVerified: false,
      },
      emailVerificationRequired,
      verificationEmailSent,
    };
  });
