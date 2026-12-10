import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

interface BetterAuthUser {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
}

interface BetterAuthSession {
  id: string;
  expiresAt: Date;
  token: string;
  userId: string;
  userAgent?: string | null | undefined;
  ipAddress?: string | null | undefined;
  [key: string]: unknown;
}

interface AuthContext {
  user: BetterAuthUser | null;
  session: BetterAuthSession | null;
  isAdmin?: boolean;
  isOrganizer?: boolean;
}

interface RoleRow {
  role: string;
}

async function getAuthAndSession(request: Request) {
  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });
  return { auth, session };
}

export const requireAuth = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null } as AuthContext });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null } as AuthContext });
    }

    const { session } = await getAuthAndSession(request);

    return next({
      context: {
        user: (session?.user ?? null) as BetterAuthUser | null,
        session: (session?.session ?? null) as BetterAuthSession | null,
      } as AuthContext,
    });
  });

export const requireAdmin = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null, isAdmin: false } as AuthContext });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isAdmin: false } as AuthContext });
    }

    const { session } = await getAuthAndSession(request);

    if (!session?.user) {
      return next({ context: { user: null, session: null, isAdmin: false } as AuthContext });
    }

    let isAdmin = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT ur.role FROM user_roles ur
          JOIN user_profile_map upm ON ur.user_id = upm.profile_id
          WHERE upm.user_id = ${session.user.id}
        `);
        isAdmin =
          (rolesResult.rows as unknown as RoleRow[])?.some((r) => r.role === "admin") ?? false;
      } catch {
        isAdmin = false;
      }
    }

    return next({
      context: {
        user: session.user as BetterAuthUser,
        session: session.session as BetterAuthSession,
        isAdmin,
      } as AuthContext,
    });
  });

export const requireOrganizer = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    return next({ context: { user: null, session: null, isOrganizer: false } as AuthContext });
  })
  .server(async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      return next({ context: { user: null, session: null, isOrganizer: false } as AuthContext });
    }

    const { session } = await getAuthAndSession(request);

    if (!session?.user) {
      return next({ context: { user: null, session: null, isOrganizer: false } as AuthContext });
    }

    let isOrganizer = false;
    if (db) {
      try {
        const rolesResult = await db.execute(sql`
          SELECT ur.role FROM user_roles ur
          JOIN user_profile_map upm ON ur.user_id = upm.profile_id
          WHERE upm.user_id = ${session.user.id}
        `);
        isOrganizer =
          (rolesResult.rows as unknown as RoleRow[])?.some((r) => r.role === "organizer") ?? false;
      } catch {
        isOrganizer = false;
      }
    }

    return next({
      context: {
        user: session.user as BetterAuthUser,
        session: session.session as BetterAuthSession,
        isOrganizer,
      } as AuthContext,
    });
  });
