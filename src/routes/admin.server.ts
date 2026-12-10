import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { z } from "zod";
import {
  getAdminStats,
  getAdminUsers,
  getAdminEvents,
  getAdminOrders,
  updateUserRole,
  updateEventStatus,
  getAdminTickets,
  getAdminTicketStats,
} from "@/lib/neon-queries";

// Helper to get authenticated admin user ID
async function getAdminUserId(): Promise<string | null> {
  const request = getRequest();
  if (!request?.headers) return null;

  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) return null;
  if (!db) throw new Error("Admin authorization is unavailable");

  // Check if user has admin role via user_profile_map (Better Auth text ID -> profile UUID)
  const rolesResult = await db.execute(sql`
    SELECT ur.role
    FROM user_roles ur
    JOIN user_profile_map upm ON upm.profile_id = ur.user_id
    WHERE upm.user_id = ${session.user.id}
  `);
  const isAdmin =
    rolesResult.rows?.some((r: Record<string, unknown>) => r["role"] === "admin") ?? false;
  if (!isAdmin) return null;

  return session.user.id;
}

export const getAdminStatsFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminStats();
  });

export const getAdminUsersFn = createServerFn({ method: "GET" })
  .validator((search: { q?: string; role?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminUsers(search);
  });

export const getAdminEventsFn = createServerFn({ method: "GET" })
  .validator((search: { q?: string; status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminEvents(search);
  });

export const getAdminOrdersFn = createServerFn({ method: "GET" })
  .validator((search: { status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminOrders(search);
  });

export const updateUserRoleFn = createServerFn({ method: "POST" })
  .validator((data: { userId: string; role: string; action: "add" | "remove" }) => data)
  .handler(async ({ data }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return updateUserRole(data.userId, data.role, data.action);
  });

export const updateEventStatusFn = createServerFn({ method: "POST" })
  .validator((data: { eventId: string; status: string }) => data)
  .handler(async ({ data }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return updateEventStatus(data.eventId, data.status);
  });

export const getAdminTicketsFn = createServerFn({ method: "GET" })
  .validator(
    (search: { q?: string; status?: string; event_id?: string; page?: string; limit?: string }) =>
      search,
  )
  .handler(async ({ data: search }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminTickets(search);
  });

export const getAdminTicketStatsFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getAdminTicketStats();
  });
