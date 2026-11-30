// Test Better Auth initialization using the built auth module
import { o as getAuth } from "./.output.build/server/_ssr/auth-CIiICqmS.mjs";

export default {
  async fetch(request, env, ctx) {
    try {
      console.log("Initializing auth...");
      const auth = await getAuth();
      console.log("Auth initialized:", !!auth);
      
      // Test getSession
      const session = await auth.api.getSession({ headers: request.headers });
      console.log("Session:", session);
      
      return new Response(JSON.stringify({ ok: true, session: !!session }), {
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
