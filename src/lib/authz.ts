import { createContext, useContext } from "react";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

export type AuthContext = {
  userId?: string | null;
  user?: { id: string; email?: string | null; name?: string | null } | null;
  session?: unknown;
  organizationId?: string | null;
  claims?: Record<string, unknown>;
};

export const AuthContextContext = createContext<AuthContext | undefined>(undefined);
export const useAuthContext = () => useContext(AuthContextContext);

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertDb() {
  if (!db) throw new Error("Database not configured");
  return db;
}

export function extractAuthUserId(context: unknown): string | null {
  if (!context || typeof context !== "object") return null;
  const ctx = context as Record<string, unknown>;
  const userObj = ctx["user"];
  if (userObj && typeof userObj === "object") {
    const id = (userObj as Record<string, unknown>)["id"];
    if (typeof id === "string" && id.length > 0) return id;
  }
  const userId = ctx["userId"];
  if (typeof userId === "string" && userId.length > 0) return userId;
  return null;
}

/**
 * Resolves a Better Auth user ID (text) or profile UUID into the corresponding `profiles.id` (UUID).
 */
export async function resolveProfileId(
  authUserId: string | null | undefined,
): Promise<string | null> {
  if (!authUserId) return null;
  const database = assertDb();

  const mapped = await database.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${authUserId}
  `);
  if (mapped.rows[0]) {
    return mapped.rows[0]["profile_id"] as string;
  }

  if (UUID_REGEX.test(authUserId)) {
    const profile = await database.execute(sql`
      SELECT id FROM profiles WHERE id = ${authUserId}::uuid
    `);
    if (profile.rows[0]) {
      return profile.rows[0]["id"] as string;
    }
  }

  return null;
}

export async function getAuthenticatedProfileId(context: unknown): Promise<string | null> {
  const rawUserId = extractAuthUserId(context);
  if (!rawUserId) return null;
  return resolveProfileId(rawUserId);
}

export async function requireAuth(context: AuthContext | undefined) {
  const rawUserId = extractAuthUserId(context);
  if (!rawUserId) {
    return { authorized: false, error: "Authentication required" };
  }
  return { authorized: true };
}

export async function requireOrganizer(context: AuthContext | undefined, eventId?: string) {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { authorized: false, error: "Authentication required" };
  }

  const database = assertDb();
  const roles = await database.execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${profileId}::uuid
  `);
  const hasOrganizerRole =
    roles.rows?.some(
      (r: Record<string, unknown>) => r["role"] === "organizer" || r["role"] === "admin",
    ) ?? false;
  if (!hasOrganizerRole) {
    return { authorized: false, error: "Organizer access required" };
  }

  if (eventId) {
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}::uuid
    `);

    if (!event.rows[0]) {
      return { authorized: false, error: "Event not found" };
    }

    const eventOrganizerId = event.rows[0]["organizer_id"] as string;
    const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${eventOrganizerId}::uuid
    `);

    const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : undefined;
    if (!organizer.rows[0] || organizerUserId !== profileId) {
      return { authorized: false, error: "Not organizer of this event" };
    }
  }
  return { authorized: true };
}

export async function requireAdmin(context: AuthContext | undefined) {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const roles = await database.execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${profileId}::uuid
  `);

  const hasAdmin = roles.rows?.some((r: Record<string, unknown>) => r["role"] === "admin");
  if (!hasAdmin) {
    return { authorized: false, error: "Admin access required" };
  }
  return { authorized: true };
}

export async function requireOrderOwnership(context: AuthContext | undefined, orderId: string) {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const order = await database.execute(sql`
    SELECT user_id FROM orders WHERE id = ${orderId}::uuid
  `);

  if (!order.rows[0]) {
    return { authorized: false, error: "Order not found" };
  }

  const orderUserId = order.rows[0]["user_id"];
  if (orderUserId !== profileId) {
    return { authorized: false, error: "Not order owner" };
  }
  return { authorized: true };
}

export function assertAuthorized(result: {
  authorized: boolean;
  error?: string;
}): asserts result is { authorized: true } {
  if (!result.authorized) {
    throw new Error(result.error ?? "Unauthorized");
  }
}

export async function getOrganizerId(
  context: AuthContext | undefined,
  eventId?: string,
): Promise<{ organizerId: string | null; error?: string }> {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { organizerId: null, error: "Authentication required" };
  }
  const database = assertDb();
  if (eventId) {
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}::uuid
    `);

    if (!event.rows[0]) {
      return { organizerId: null, error: "Event not found" };
    }

    const organizerId = event.rows[0]["organizer_id"];
    if (organizerId) {
      return { organizerId: organizerId as string };
    }
  }

  const organizer = await database.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${profileId}::uuid
  `);

  if (!organizer.rows[0]) {
    return { organizerId: null, error: "Organizer record not found" };
  }
  return { organizerId: organizer.rows[0]["id"] as string };
}

export async function getUserRoles(
  context: AuthContext | undefined,
): Promise<{ roles: string[]; error?: string }> {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { roles: [], error: "Authentication required" };
  }
  const database = assertDb();
  const roles = await database.execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${profileId}::uuid
  `);

  return { roles: roles.rows.map((r: Record<string, unknown>) => r["role"] as string) };
}

export async function requireOrganizerOwnership(
  context: AuthContext | undefined,
  eventId?: string,
) {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  if (eventId) {
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}::uuid
    `);

    if (!event.rows[0]) {
      return { authorized: false, error: "Event not found" };
    }

    const eventOrganizerId = event.rows[0]["organizer_id"] as string;
    const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${eventOrganizerId}::uuid
    `);

    const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : undefined;
    if (!organizer.rows[0] || organizerUserId !== profileId) {
      return { authorized: false, error: "Not organizer owner" };
    }
  }
  return { authorized: true };
}

export async function requireTicketOwnership(context: AuthContext | undefined, ticketId: string) {
  const profileId = await getAuthenticatedProfileId(context);
  if (!profileId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const ticket = await database.execute(sql`
    SELECT user_id FROM tickets WHERE id = ${ticketId}::uuid
  `);

  if (!ticket.rows[0]) {
    return { authorized: false, error: "Ticket not found" };
  }

  const ticketUserId = ticket.rows[0]["user_id"];
  if (ticketUserId !== profileId) {
    return { authorized: false, error: "Not ticket owner" };
  }
  return { authorized: true };
}
