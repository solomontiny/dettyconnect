// Test core module import
import * as core from "./.output.build/server/_libs/@better-auth/core+[...].mjs";

export default {
  async fetch(request, env, ctx) {
    try {
      console.log("Core module keys:", Object.keys(core).slice(0, 20));
      console.log("createAuthMiddleware:", typeof core.v);
      console.log("createMiddleware:", typeof core.createMiddleware);

      return new Response(
        JSON.stringify({
          ok: true,
          hasCreateAuthMiddleware: typeof core.v === "function",
          hasCreateMiddleware: typeof core.createMiddleware === "function",
        }),
        {
          headers: { "content-type": "application/json" },
        },
      );
    } catch (error) {
      console.error("Error:", error);
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
