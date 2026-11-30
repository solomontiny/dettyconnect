import { createFileRoute } from "@tanstack/react-router";
import { getAuth } from "@/lib/auth";

function AuthApiComponent() {
  return null;
}

export const Route = createFileRoute("/api/auth/$")({
  component: AuthApiComponent,
  server: {
    handlers: {
      ANY: async ({ request }) => {
        const auth = await getAuth();
        const url = new URL(request.url);
        const path = url.pathname.replace("/api/auth", "") || "/";

        const headers = new Headers(request.headers);
        headers.set("x-forwarded-path", path);

        return auth.handler(new Request(`${url.origin}/api/auth${path}${url.search}`, {
          method: request.method,
          headers,
          body: request.method !== "GET" && request.method !== "HEAD" ? request.body : null,
        }));
      },
    },
  },
});