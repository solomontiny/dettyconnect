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

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getProfileIdFromAuthUserId(authUserId: string): Promise<string | null> {
  if (!db) return null;

  // First try to get profile via user_profile_map (Better Auth text ID -> profile UUID)
  const mappedResult = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${authUserId}
  `);
  if (mappedResult.rows[0]) {
    return mappedResult.rows[0]["profile_id"] as string;
  }

  // If the auth user ID is already a UUID, it might be the profile ID directly
  if (UUID_REGEX.test(authUserId)) {
    const profileResult = await db.execute(sql`
      SELECT id FROM profiles WHERE id = ${authUserId}::uuid
    `);
    if (profileResult.rows[0]) {
      return profileResult.rows[0]["id"] as string;
    }
  }

  return null;
}

async function getAuthAndSession(request: Request) {
  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });
  return { auth, session };
}

async function getUserRoles(profileId: string): Promise<string[]> {
  if (!db) return [];
  try {
    const rolesResult = await db.execute(sql`
      SELECT role FROM user_roles WHERE user_id = ${profileId}::uuid
    `);
    return (rolesResult.rows as unknown as RoleRow[])?.map((r) => r.role) ?? [];
  } catch {
    return [];
  }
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
    const profileId = await getProfileIdFromAuthUserId(session.user.id);
    if (profileId) {
      const roles = await getUserRoles(profileId);
      isAdmin = roles.some((r) => r === "admin");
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
    const profileId = await getProfileIdFromAuthUserId(session.user.id);
    if (profileId) {
      const roles = await getUserRoles(profileId);
      isOrganizer = roles.some((r) => r === "organizer" || r === "admin");
    }

    return next({
      context: {
        user: session.user as BetterAuthUser,
        session: session.session as BetterAuthSession,
        isOrganizer,
      } as AuthContext,
    });
  });
