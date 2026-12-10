import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { auth } from "@/lib/auth";

export const verifyEmail = createServerFn({ method: "POST" })
  .validator(z.object({ token: z.string().min(1) }))
  .handler(async ({ data }) => {
    await auth.api.verifyEmail({
      query: { token: data.token },
    });

    return { success: true, message: "Email verified successfully" };
  });
