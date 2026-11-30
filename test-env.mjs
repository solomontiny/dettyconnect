export default {
  async fetch(request, env, ctx) {
    return new Response(JSON.stringify({ 
      hasDatabaseUrl: !!env.DATABASE_URL,
      hasBetterAuthSecret: !!env.BETTER_AUTH_SECRET,
      hasBetterAuthUrl: !!env.BETTER_AUTH_URL,
      databaseUrlPrefix: env.DATABASE_URL?.substring(0, 50),
      betterAuthUrl: env.BETTER_AUTH_URL
    }), {
      headers: { "content-type": "application/json" }
    });
  }
};
