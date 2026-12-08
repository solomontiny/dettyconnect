import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

async function getAuthAndSession(request: Request) {
  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });
  return { auth, session };
}

export const requireAuth = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null } });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null } as any });
    }

    const { session } = await getAuthAndSession(request);

    return next({
      context: {
        user: session?.user ?? null,
        session: session?.session ?? null,
      } as any,
    });
  });

export const requireAdmin = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null, isAdmin: false } });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isAdmin: false } as any });
    }

    const { session } = await getAuthAndSession(request);

    if (!session?.user) {
      return next({ context: { user: null, session: null, isAdmin: false } as any });
    }

    let isAdmin = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT ur.role FROM user_roles ur
          JOIN user_profile_map upm ON ur.user_id = upm.profile_id
          WHERE upm.user_id = ${session.user.id}
        `);
        isAdmin = rolesResult.rows?.some((r: Record<string, unknown>) => r["role"] === "admin") ?? false;
      } catch {
        isAdmin = false;
      }
    }

    return next({
      context: {
        user: session.user,
        session: session.session,
        isAdmin,
      } as any,
    });
  });

export const requireOrganizer = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null, isOrganizer: false } });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isOrganizer: false } as any });
    }

    const { session } = await getAuthAndSession(request);

    if (!session?.user) {
      return next({ context: { user: null, session: null, isOrganizer: false } as any });
    }

    let isOrganizer = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT ur.role FROM user_roles ur
          JOIN user_profile_map upm ON ur.user_id = upm.profile_id
          WHERE upm.user_id = ${session.user.id}
        `);
        isOrganizer = rolesResult.rows?.some((r: Record<string, unknown>) => r["role"] === "organizer") ?? false;
      } catch {
        isOrganizer = false;
      }
    }

    return next({
      context: {
        user: session.user,
        session: session.session,
        isOrganizer,
      } as any,
    });
  });