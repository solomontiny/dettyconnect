import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";

export const requireAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const request = getRequest();
  if (!request?.headers) {
    return next({ context: { user: null, session: null } as any });
  }

  const auth = await getAuth();
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  return next({
    context: {
      user: session?.user ?? null,
      session: session?.session ?? null,
    } as any,
  });
});
