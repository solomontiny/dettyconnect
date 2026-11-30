import { createServerFn } from "@tanstack/react-start";
import { getAuth } from "@/lib/auth";
import { z } from "zod";

export const signIn = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().email(), password: z.string() }))
  .handler(async ({ data }) => {
    const auth = await getAuth();
    const result = await auth.api.signInEmail({
      body: {
        email: data.email,
        password: data.password,
      },
    });
    return result;
  });