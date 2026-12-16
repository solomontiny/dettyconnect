import { createFileRoute } from "@tanstack/react-router";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

function UserProfileApiComponent() {
  return null;
}

export const Route = createFileRoute("/api/user/profile")({
  component: UserProfileApiComponent,
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const auth = await getAuth(request);
          const session = await auth.api.getSession({ headers: request.headers });

          if (!session?.session || !session?.user) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
              status: 401,
              headers: { "Content-Type": "application/json" },
            });
          }

          const userId = session.user.id;

          if (!db) {
            return new Response(JSON.stringify({ error: "Database not configured" }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          // First try to get profile via user_profile_map (Better Auth text ID -> profile UUID)
          const profileResult = await db.execute(sql`
            SELECT p.full_name, p.phone, p.avatar_url, u.email
            FROM profiles p
            JOIN user_profile_map upm ON upm.profile_id = p.id
            LEFT JOIN "user" u ON u.id = upm.user_id
            WHERE upm.user_id = ${userId}
          `);

          // If no profile found via map, check if the user ID itself is a UUID (profile ID)
          let profile = null;
          if (profileResult.rows.length === 0) {
            // Check if userId is a UUID (meaning it's already a profile ID)
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (uuidRegex.test(userId)) {
              const directProfileResult = await db.execute(sql`
                SELECT p.full_name, p.phone, p.avatar_url, u.email
                FROM profiles p
                LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
                LEFT JOIN "user" u ON u.id = upm.user_id
                WHERE p.id = ${userId}::uuid
              `);
              if (directProfileResult.rows.length > 0) {
                profile = directProfileResult.rows[0] as Record<string, unknown>;
              }
            }
          } else {
            profile = profileResult.rows[0] as Record<string, unknown>;
          }

          if (!profile) {
            return new Response(JSON.stringify({ error: "Profile not found" }), {
              status: 404,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(
            JSON.stringify({
              full_name: profile["full_name"],
              phone: profile["phone"],
              avatar_url: profile["avatar_url"],
              email: profile["email"] ?? session.user.email,
            }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            },
          );
        } catch (error) {
          console.error("[User Profile API] Error:", error);
          return new Response(JSON.stringify({ error: "Internal server error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
