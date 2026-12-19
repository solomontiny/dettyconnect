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
  createEvent,
  resolveProfileId,
  getOwnerFinancialDashboard,
} from "@/lib/neon-queries";
import { geocodeEventLocation } from "@/lib/geocoding";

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

// Helper to get authenticated admin user ID
async function getAdminUserId(): Promise<string | null> {
  const request = getRequest();
  if (!request?.headers) return null;

  const auth = await getAuth(request);
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session?.user) return null;
  if (!db) throw new Error("Admin authorization is unavailable");

  // Resolve Better Auth user ID to profile ID via user_profile_map
  const profileId = await resolveProfileId(session.user.id);
  if (!profileId) return null;

  // Check if user has admin role via user_roles (using profile ID)
  const rolesResult = await db.execute(sql`
    SELECT ur.role
    FROM user_roles ur
    WHERE ur.user_id = ${profileId}::uuid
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

export const createAdminEventFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    // Admins can specify organizer_id directly, or we use the first organizer
    const organizerId = data["organizer_id"] as string;
    if (!organizerId) throw new Error("Organizer ID required");

    const rawEndsAt = data["ends_at"];
    const endsAt = typeof rawEndsAt === "string" && rawEndsAt.trim() !== "" ? rawEndsAt : null;
    const bannerUrl = data["banner_url"] as string | null;

    const venue = String(data["venue"] ?? "");
    const address = String(data["address"] ?? "");
    const city = String(data["city"] ?? "Lagos");

    const { latitude, longitude } = await geocodeEventLocation(venue, address, city);

    return createEvent(userId, {
      name: String(data["name"] ?? ""),
      description: String(data["description"] ?? ""),
      category: String(data["category"] ?? ""),
      starts_at: String(data["starts_at"] ?? ""),
      ends_at: endsAt,
      venue,
      address,
      city,
      banner_url: bannerUrl,
      latitude,
      longitude,
    });
  });

export const getAdminOrganizersFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    if (!db) return [];
    const result = await db.execute(sql`
      SELECT id, business_name FROM organizers ORDER BY business_name
    `);
    return result.rows as Array<{ id: string; business_name: string }>;
  });

export const getOwnerFinancialDashboardFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getOwnerFinancialDashboard();
  });
