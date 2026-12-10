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
        try {
          const auth = await getAuth(request);
          const url = new URL(request.url);
          const path = url.pathname.replace("/api/auth", "") || "/";

          const headers = new Headers(request.headers);
          headers.set("x-forwarded-path", path);

          let body: BodyInit | null = null;
          if (request.method !== "GET" && request.method !== "HEAD") {
            const arrayBuffer = await request.arrayBuffer();
            body = arrayBuffer;
          }

          const authRequest = new Request(`${url.origin}/api/auth${path}${url.search}`, {
            method: request.method,
            headers,
            body,
          });

          console.log("[Auth API] Handling request:", request.method, path);
          const response = await auth.handler(authRequest);
          console.log("[Auth API] Response status:", response.status);
          return response;
        } catch (error) {
          console.error("[Auth API] Error:", error);
          const message = error instanceof Error ? error.message : String(error);
          const stack = error instanceof Error ? error.stack : undefined;
          return new Response(JSON.stringify({ error: "Internal Server Error", message, stack }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }
      },
    },
  },
});
