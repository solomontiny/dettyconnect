import { createMiddleware } from "@tanstack/react-start";

export const attachAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const baseUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/auth/get-session`
      : "/api/auth/get-session";
  const response = await fetch(baseUrl, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  const session = response.ok ? await response.json() : null;
  return next({
    headers: session?.session ? { Authorization: `Bearer ${session.session.token}` } : {},
  });
});
