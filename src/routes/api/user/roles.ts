import { createFileRoute } from "@tanstack/react-router";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

function UserRolesApiComponent() {
  return null;
}

export const Route = createFileRoute("/api/user/roles")({
  component: UserRolesApiComponent,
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

          const rolesResult = await db.execute(sql`
            SELECT ur.role
            FROM user_roles ur
            JOIN user_profile_map upm ON upm.profile_id = ur.user_id
            WHERE upm.user_id = ${userId}
            ORDER BY
              CASE ur.role
                WHEN 'admin' THEN 1
                WHEN 'staff' THEN 2
                WHEN 'organizer' THEN 3
                WHEN 'customer' THEN 4
                ELSE 5
              END
          `);

          const roles = rolesResult.rows.map((r) => r["role"] as string);

          return new Response(
            JSON.stringify({ roles }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            }
          );
        } catch (error) {
          console.error("[User Roles API] Error:", error);
          return new Response(JSON.stringify({ error: "Internal server error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});