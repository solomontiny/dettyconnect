import { createServerFn } from "@tanstack/react-start";
import { getAuth } from "@/lib/auth";
import { getRequest } from "@tanstack/react-start/server";
import { db, sql } from "@/lib/db-http";
import { z } from "zod";
import { hashPassword, verifyPassword } from "better-auth/crypto";

function getAuthWithRequest() {
  const request = getRequest();
  return getAuth(request);
}

export const signUp = createServerFn({ method: "POST" })
  .validator(
    z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) }),
  )
  .handler(async ({ data }) => {
    const passwordHash = await hashPassword(data.password);
    const sessionToken = crypto.randomUUID();
    const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const verificationToken = crypto.randomUUID();
    const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    if (!sql) throw new Error("Database not configured");

    const result = await sql`
      SELECT * FROM public.register_user_with_profile(
        ${data.email},
        ${passwordHash},
        ${data.name},
        ${sessionToken},
        ${sessionExpiresAt.toISOString()},
        ${verificationToken},
        ${verificationExpiresAt.toISOString()}
      )
    `;

    const rows = result as Record<string, unknown>[];
    const row = rows[0];
    if (!row) {
      throw new Error("Registration failed");
    }

    return {
      user: {
        id: row["user_id"] as string,
        name: data.name,
        email: data.email,
        emailVerified: false,
      },
      session: {
        token: row["session_token"] as string,
        expiresAt: sessionExpiresAt.toISOString(),
      },
      verificationToken: row["verification_token"] as string,
    };
  });

export const signIn = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email(), password: z.string() }))
  .handler(async ({ data }) => {
    const auth = await getAuthWithRequest();
    const result = await auth.api.signInEmail({
      body: {
        email: data.email,
        password: data.password,
      },
    });
    return result;
  });

export const signOut = createServerFn({ method: "POST" })
  .validator(z.void())
  .handler(async () => {
    const auth = await getAuthWithRequest();
    await auth.api.signOut({
      headers: new Headers(),
    });
  });

export const getSession = createServerFn({ method: "GET" })
  .validator(z.void())
  .handler(async ({ context }) => {
    const auth = await getAuthWithRequest();
    const headers = (context as any)?.request?.headers ?? new Headers();
    const session = await auth.api.getSession({
      headers,
    });
    return session;
  });

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email() }))
  .handler(async ({ data }) => {
    const auth = await getAuthWithRequest();
    await auth.api.requestPasswordReset({
      body: { email: data.email },
    });
  });

export const resetPassword = createServerFn({ method: "POST" })
  .validator(z.object({ token: z.string(), password: z.string().min(8) }))
  .handler(async ({ data }) => {
    const auth = await getAuthWithRequest();
    await auth.api.resetPassword({
      body: { token: data.token, newPassword: data.password },
    });
  });

export const verifyEmail = createServerFn({ method: "POST" })
  .validator(z.object({ token: z.string() }))
  .handler(async ({ data }) => {
    const auth = await getAuthWithRequest();
    // verifyEmail might not accept body, try calling with token as query param
    await auth.api.verifyEmail({
      query: { token: data.token },
    } as any);
  });