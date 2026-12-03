import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { getAuth } from "@/lib/auth";

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const auth = await getAuth(request);

    const result = await auth.api.signUpEmail({
      body: {
        email: data.email,
        password: data.password,
        name: data.name,
      },
    });

    if (!result.user) {
      throw new Error("Registration failed");
    }

    const userId = result.user.id;

    // Send verification email if email verification is required
    if (!result.user.emailVerified) {
      try {
        await auth.api.sendVerificationEmail({
          body: {
            email: data.email,
            callbackURL: `${new URL(request.url).origin}/verify-email`,
          },
          headers: request.headers,
        });
      } catch (error) {
        console.error("[signup] Failed to send verification email:", error);
      }
    }

    if (db) {
      try {
        const profileResult = await db.execute(sql`
          INSERT INTO profiles (id, full_name)
          VALUES (gen_random_uuid(), ${data.name})
          RETURNING id
        `);

        if (profileResult.rows[0]) {
          const profileId = profileResult.rows[0]["id"] as string;

          await db.execute(sql`
            INSERT INTO user_profile_map (user_id, profile_id)
            VALUES (${userId}, ${profileId})
            ON CONFLICT (user_id) DO NOTHING
          `);

          await db.execute(sql`
            INSERT INTO user_roles (user_id, role)
            VALUES (${profileId}, 'customer')
            ON CONFLICT (user_id, role) DO NOTHING
          `);
        }
      } catch (error) {
        console.error("[signup] Failed to create profile/roles:", error);
      }
    }

    return {
      user: {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        emailVerified: result.user.emailVerified,
      },
      token: result.token ?? null,
    };
  });