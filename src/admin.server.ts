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

export const updateAdminEventFn = createServerFn({ method: "POST" })
  .validator((data: { eventId: string; updates: Record<string, unknown> }) => data)
  .handler(async ({ data }) => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    if (!db) throw new Error("Database not configured");

    const { eventId, updates } = data;

    // Build the UPDATE query dynamically based on provided fields
    const setFragments: ReturnType<typeof sql>[] = [];

    if (typeof updates["name"] === "string") setFragments.push(sql`name = ${updates["name"]}`);
    if (typeof updates["description"] === "string")
      setFragments.push(sql`description = ${updates["description"]}`);
    if (typeof updates["category"] === "string")
      setFragments.push(sql`category = ${updates["category"]}`);
    if (typeof updates["starts_at"] === "string" && updates["starts_at"].length > 0) {
      setFragments.push(sql`starts_at = ${updates["starts_at"]}`);
    }
    if ("ends_at" in updates) {
      const endsAt =
        typeof updates["ends_at"] === "string" && updates["ends_at"].trim() !== ""
          ? updates["ends_at"]
          : null;
      setFragments.push(sql`ends_at = ${endsAt}`);
    }
    if (typeof updates["venue"] === "string") setFragments.push(sql`venue = ${updates["venue"]}`);
    if (typeof updates["address"] === "string")
      setFragments.push(sql`address = ${updates["address"]}`);
    if (typeof updates["city"] === "string") setFragments.push(sql`city = ${updates["city"]}`);
    if ("banner_url" in updates) {
      const bannerUrl =
        typeof updates["banner_url"] === "string" && updates["banner_url"].trim() !== ""
          ? updates["banner_url"]
          : null;
      setFragments.push(sql`banner_url = ${bannerUrl}`);
    }
    if ("latitude" in updates) {
      const latitude =
        typeof updates["latitude"] === "string" && updates["latitude"].trim() !== ""
          ? updates["latitude"]
          : null;
      setFragments.push(sql`latitude = ${latitude}`);
    }
    if ("longitude" in updates) {
      const longitude =
        typeof updates["longitude"] === "string" && updates["longitude"].trim() !== ""
          ? updates["longitude"]
          : null;
      setFragments.push(sql`longitude = ${longitude}`);
    }

    if (setFragments.length === 0) {
      return { id: eventId };
    }

    const setClause = sql.join(setFragments, sql`, `);

    const result = await db.execute(sql`
      UPDATE events SET ${setClause}, updated_at = NOW()
      WHERE id = ${eventId}::uuid
      RETURNING id
    `);

    if (!result.rows[0]) return null;
    return { id: result.rows[0]["id"] as string };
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

    const eventId = data["eventId"] as string | undefined;

    if (eventId) {
      // Editing existing event - validate admin access and update
      if (!db) throw new Error("Database not configured");

      // Get profile ID from auth user ID via user_profile_map
      const profileResult = await db.execute(sql`
        SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
      `);

      let profileId: string;
      if (profileResult.rows[0]) {
        profileId = profileResult.rows[0]["profile_id"] as string;
      } else if (UUID_REGEX.test(userId)) {
        const profileCheck = await db.execute(sql`
          SELECT id FROM profiles WHERE id = ${userId}::uuid
        `);
        if (profileCheck.rows[0]) {
          profileId = profileCheck.rows[0]["id"] as string;
        }
      }

      if (!profileId) throw new Error("Admin profile not found");

      // Validate the event exists (admin can edit any event)
      const eventCheck = await db.execute(sql`
        SELECT id, organizer_id FROM events WHERE id = ${eventId}::uuid
      `);

      if (!eventCheck.rows[0]) {
        throw new Error("Event not found");
      }

      // If organizer_id is not specified, resolve it from the existing event
      let organizerId = data["organizer_id"] as string | undefined;
      if (!organizerId) {
        organizerId = eventCheck.rows[0]["organizer_id"] as string;
      }

      const rawEndsAt = data["ends_at"];
      const endsAt = typeof rawEndsAt === "string" && rawEndsAt.trim() !== "" ? rawEndsAt : null;
      const bannerUrl = data["banner_url"] as string | null;

      const venue = String(data["venue"] ?? "");
      const address = String(data["address"] ?? "");
      const city = String(data["city"] ?? "Lagos");

      const { latitude, longitude } = await geocodeEventLocation(venue, address, city);

      return updateEventAdmin(userId, eventId, {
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
    }

    // Admins can specify organizer_id directly, or we resolve their own organizer record
    let organizerId = data["organizer_id"] as string | undefined;

    if (!organizerId) {
      // Auto-resolve the admin's organizer record via profile ID
      if (!db) throw new Error("Database not configured");

      // Get profile ID from auth user ID via user_profile_map
      const profileResult = await db.execute(sql`
        SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
      `);

      let profileId: string;
      if (profileResult.rows[0]) {
        profileId = profileResult.rows[0]["profile_id"] as string;
      } else if (UUID_REGEX.test(userId)) {
        // Check if user ID is already a UUID (profile ID)
        const profileCheck = await db.execute(sql`
          SELECT id FROM profiles WHERE id = ${userId}::uuid
        `);
        if (profileCheck.rows[0]) {
          profileId = profileCheck.rows[0]["id"] as string;
        }
      }

      if (!profileId) throw new Error("Admin profile not found");

      // Check if organizer record exists, otherwise create one
      const organizerResult = await db.execute(sql`
        SELECT id FROM organizers WHERE user_id = ${profileId}::uuid
      `);

      if (organizerResult.rows[0]) {
        organizerId = organizerResult.rows[0]["id"] as string;
      } else {
        // Create organizer record with pending verification
        const newOrganizer = await db.execute(sql`
          INSERT INTO organizers (user_id, business_name, contact_email, phone, verification_status)
          VALUES (${profileId}::uuid, '', '', '', 'pending')
          RETURNING id
        `);
        if (!newOrganizer.rows[0]) {
          throw new Error("Failed to create organizer");
        }
        organizerId = newOrganizer.rows[0]["id"] as string;

        // Assign organizer role
        await db.execute(sql`
          INSERT INTO user_roles (user_id, role)
          VALUES (${profileId}::uuid, 'organizer')
          ON CONFLICT (user_id, role) DO NOTHING
        `);
      }
    }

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
      SELECT id, business_name, contact_email, phone, verification_status FROM organizers ORDER BY business_name
    `);
    return result.rows as Array<{
      id: string;
      business_name: string;
      contact_email: string;
      phone: string;
      verification_status: string;
    }>;
  });

export const getOwnerFinancialDashboardFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAdminUserId();
    if (!userId) throw new Error("Admin access required");

    return getOwnerFinancialDashboard();
  });
