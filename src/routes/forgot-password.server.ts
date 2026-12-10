import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { auth } from "@/lib/auth";

export const forgotPassword = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email() }))
  .handler(async ({ data }) => {
    const request = getRequest();

    await auth.api.requestPasswordReset({
      body: {
        email: data.email,
        redirectTo: `${new URL(request.url).origin}/reset-password`,
      },
      headers: request.headers,
    });

    // Always return success to prevent email enumeration
    return { success: true };
  });
