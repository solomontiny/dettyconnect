import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { getAuth } from "@/lib/auth";
import { requiresEmailVerification } from "@/lib/auth-policy";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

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

    const auth = await getAuth(request);

    const emailVerificationRequired = requiresEmailVerification(
      {
        NODE_ENV: getEnv("NODE_ENV"),
        BETTER_AUTH_URL: getEnv("BETTER_AUTH_URL"),
        ALLOW_UNVERIFIED_WORKERS_DEV_TESTING: getEnv("ALLOW_UNVERIFIED_WORKERS_DEV_TESTING"),
      },
      new URL(request.url).origin,
    );

    const result = await auth.api.signUpEmail({
      body: {
        email,
        password: data.password,
        name: data.name.trim(),
      },
      headers: request.headers,
    });

    let verificationEmailSent = false;

    if (emailVerificationRequired && result.user) {
      try {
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

    // Create profile and user_profile_map for the new user
    if (result.user && db) {
      try {
        // Create profile with the user's name
        const profileResult = await db.execute(sql`
          INSERT INTO profiles (id, full_name, updated_at)
          VALUES (gen_random_uuid(), ${data.name.trim()}, NOW())
          RETURNING id
        `);

        if (profileResult.rows[0]) {
          const profileId = profileResult.rows[0]["id"] as string;

          // Create user_profile_map linking Better Auth user ID to profile UUID
          await db.execute(sql`
            INSERT INTO user_profile_map (user_id, profile_id, created_at)
            VALUES (${result.user.id}, ${profileId}::uuid, NOW())
            ON CONFLICT (user_id) DO NOTHING
          `);

          // Assign default 'customer' role
          await db.execute(sql`
            INSERT INTO user_roles (user_id, role, created_at)
            VALUES (${profileId}::uuid, 'customer'::app_role, NOW())
            ON CONFLICT (user_id, role) DO NOTHING
          `);
        }
      } catch (error) {
        console.error("[signup] Failed to create profile or mapping:", error);
        // Don't fail signup if profile creation fails - user can still log in
      }
    }

    return {
      user: result.user
        ? {
            id: result.user.id,
            name: result.user.name,
            email: result.user.email,
            emailVerified: result.user.emailVerified,
          }
        : null,
      emailVerificationRequired,
      verificationEmailSent,
    };
  });
