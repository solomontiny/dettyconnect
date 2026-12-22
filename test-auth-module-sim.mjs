// Simulate auth module top-level code
import processModule from "node:process";
import { v as createAuthMiddleware } from "./.output.build/server/_libs/@better-auth/core+[...].mjs";

console.log("processModule.env.DATABASE_URL:", processModule.env.DATABASE_URL ? "set" : "not set");
console.log("createAuthMiddleware:", typeof createAuthMiddleware);

const sqlClient = processModule.env["DATABASE_URL"] ? "mock" : null;
console.log("sqlClient:", sqlClient);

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
