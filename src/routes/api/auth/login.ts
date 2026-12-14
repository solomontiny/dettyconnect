import { createFileRoute } from "@tanstack/react-router";
import { getAuth } from "@/lib/auth";

function LoginApiComponent() {
  return null;
}

export const Route = createFileRoute("/api/auth/login")({
  component: LoginApiComponent,
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { email, password } = body;

          if (!email || !password) {
            return new Response(JSON.stringify({ error: "Email and password required" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          const auth = await getAuth(request);
          const result = await auth.api.signInEmail({
            body: { email, password },
            headers: request.headers,
          });

          if (!result.user) {
            return new Response(JSON.stringify({ error: "Invalid credentials" }), {
              status: 401,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(
            JSON.stringify({
              user: {
                id: result.user.id,
                email: result.user.email,
                name: result.user.name,
                emailVerified: result.user.emailVerified,
              },
            }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            },
          );
        } catch (error) {
          console.error("[Login API] Error:", error);
          return new Response(JSON.stringify({ error: "Sign in failed" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});