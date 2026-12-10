import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { auth } from "@/lib/auth";

export const resetPassword = createServerFn({ method: "POST" })
  .validator(z.object({ token: z.string().min(1), newPassword: z.string().min(8) }))
  .handler(async ({ data }) => {
    await auth.api.resetPassword({
      body: {
        token: data.token,
        newPassword: data.newPassword,
      },
    });

    return { success: true };
  });
