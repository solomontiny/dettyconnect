// Test node:process import
import processModule from "node:process";

export default {
  async fetch(request, env, ctx) {
    try {
      console.log("processModule:", processModule);
      console.log("processModule.env:", processModule.env);
      console.log("DATABASE_URL:", processModule.env.DATABASE_URL);
      console.log("BETTER_AUTH_SECRET:", processModule.env.BETTER_AUTH_SECRET ? "set" : "not set");

      return new Response(
        JSON.stringify({
          ok: true,
          hasProcess: !!processModule,
          hasEnv: !!processModule.env,
          hasDatabaseUrl: !!processModule.env.DATABASE_URL,
          hasBetterAuthSecret: !!processModule.env.BETTER_AUTH_SECRET,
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
