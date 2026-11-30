// Test full auth module import
import { o as getAuth } from "./.output.build/server/_ssr/auth-SmcA2JZc.mjs";

export default {
  async fetch(request, env, ctx) {
    try {
      console.log("Calling getAuth...");
      const auth = await getAuth();
      console.log("Auth initialized:", !!auth);
      
      return new Response(JSON.stringify({ ok: true, auth: !!auth }), {
        headers: { "content-type": "application/json" }
      });
    } catch (error) {
      console.error("Error:", error);
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" }
      });
    }
  }
};
