import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

export const requireAuth = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null } as any });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null } as any });
    }

    const auth = await getAuth(request);
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    return next({
      context: {
        user: session?.user ?? null,
        session: session?.session ?? null,
      } as any,
    });
  });

export const requireAdmin = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null, isAdmin: false } as any });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isAdmin: false } as any });
    }

    const auth = await getAuth(request);
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return next({ context: { user: null, session: null, isAdmin: false } as any });
    }

    let isAdmin = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT role FROM user_roles WHERE user_id = ${session.user.id}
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
    return next({ context: { user: null, session: null, isOrganizer: false } as any });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isOrganizer: false } as any });
    }

    const auth = await getAuth(request);
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return next({ context: { user: null, session: null, isOrganizer: false } as any });
    }

    let isOrganizer = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT role FROM user_roles WHERE user_id = ${session.user.id}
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
