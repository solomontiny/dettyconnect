import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const auth = await getAuth(request);
    const email = data.email.trim().toLowerCase();
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password: data.password,
        name: data.name.trim(),
      },
      headers: request.headers,
    });

    if (!result?.user) {
      throw new Error("Registration failed");
    }

    const profileResult = await db.execute(sql`
      INSERT INTO public.profiles (id, full_name, created_at, updated_at)
      VALUES (gen_random_uuid(), ${data.name.trim()}, now(), now())
      ON CONFLICT (id) DO NOTHING
      RETURNING id
    `);
    const profileId = profileResult.rows[0]?.["id"] as string | undefined;
    if (!profileId) {
      throw new Error("Registration completed but profile setup failed");
    }
    await db.execute(sql`
      INSERT INTO public.user_profile_map (user_id, profile_id, created_at)
      VALUES (${result.user.id}, ${profileId}::uuid, now())
      ON CONFLICT (user_id) DO UPDATE SET profile_id = EXCLUDED.profile_id
    `);
    await db.execute(sql`
      INSERT INTO public.user_roles (user_id, role, created_at)
      VALUES (${profileId}::uuid, 'customer', now())
      ON CONFLICT (user_id, role) DO NOTHING
    `);

    try {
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
        id: result.user.id,
        name: result.user.name,
        email,
        emailVerified: Boolean(result.user.emailVerified),
      },
      session: result.token
        ? { token: result.token, expiresAt: null }
        : null,
    };
  });