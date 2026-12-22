// Test createAuthMiddleware call
import { v as createAuthMiddleware } from "./.output.build/server/_libs/@better-auth/core+[...].mjs";

console.log("createAuthMiddleware type:", typeof createAuthMiddleware);

try {
  const middleware = createAuthMiddleware(async (ctx) => {
    return { session: null };
  });
  console.log("Middleware created:", typeof middleware);
} catch (error) {
  console.error("Error creating middleware:", error);
}

export default {
  async fetch(request, env, ctx) {
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "content-type": "application/json" },
    });
  },
};
