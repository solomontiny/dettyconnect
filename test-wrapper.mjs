// Minimal test worker using the built output
import handler from "./.output.build/server/index.mjs";

export default {
  async fetch(request, env, ctx) {
    console.log("Request:", request.url);
    try {
      const response = await handler.fetch(request, env, ctx);
      console.log("Response:", response.status);
      return response;
    } catch (error) {
      console.error("Error:", error);
      return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
