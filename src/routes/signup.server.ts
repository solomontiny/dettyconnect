import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { getAuth } from "@/lib/auth";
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
