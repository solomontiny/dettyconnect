// Minimal test worker using the built output
import handler from "./.output.build/server/index.mjs";

export default {
  async fetch(request, env, ctx) {
    console.log("=== REQUEST START ===");
    console.log("URL:", request.url);
    console.log("Method:", request.method);
    console.log("Headers:", Object.fromEntries(request.headers.entries()));
    try {
      const response = await handler.fetch(request, env, ctx);
      console.log("=== RESPONSE ===");
      console.log("Status:", response.status);
      console.log("Headers:", Object.fromEntries(response.headers.entries()));
      return response;
    } catch (error) {
      console.error("=== ERROR CAUGHT ===");
      console.error("Message:", error.message);
      console.error("Stack:", error.stack);
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
