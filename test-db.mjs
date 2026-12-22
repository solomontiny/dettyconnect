import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

// This won't work because imports aren't bundled, but let's try a different approach
export default {
  async fetch(request, env, ctx) {
    try {
      const sql = neon(env.DATABASE_URL);
      const result = await sql`SELECT 1 as test`;
      return new Response(JSON.stringify({ ok: true, result }), {
        headers: { "content-type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
