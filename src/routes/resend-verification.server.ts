import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { auth } from "@/lib/auth";

export const resendVerificationEmail = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email().optional() }))
  .handler(async ({ data }) => {
    const request = getRequest();

    const session = await auth.api.getSession({ headers: request.headers });

    let email = data.email;
    if (!email) {
      if (!session?.session || !session?.user) {
        throw new Error("Not authenticated and no email provided");
      }
      email = session.user.email;
    }

    await auth.api.sendVerificationEmail({
      body: {
        email,
        callbackURL: `${new URL(request.url).origin}/verify-email`,
      },
      headers: request.headers,
    });

    return { success: true };
  });
