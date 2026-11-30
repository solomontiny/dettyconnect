import { createMiddleware } from "@tanstack/react-start";
import { authClient } from "./auth-client";

export const attachAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const client = await authClient;
  const getSession = client["getSession"];
  const session = await getSession();
  return next({
    headers: session?.data?.session ? { Authorization: `Bearer ${session.data.session.token}` } : {},
  });
});
