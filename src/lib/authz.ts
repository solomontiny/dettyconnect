import { createContext, useContext } from "react";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

export type AuthContext = {
  userId: string | null;
  session: boolean;
  organizationId: string | null;
  claims?: Record<string, unknown>;
};

export const AuthContextContext = createContext<AuthContext | undefined>(undefined);
export const useAuthContext = () => useContext(AuthContextContext);

function assertDb() {
  if (!db) throw new Error("Database not configured");
  return db;
}

export async function requireAuth(context: AuthContext | undefined) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  return { authorized: true };
}

export async function requireOrganizer(context: AuthContext | undefined, eventId?: string) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  if (eventId) {
    const database = assertDb();
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}
    `);
    
    if (!event.rows[0]) {
      return { authorized: false, error: "Event not found" };
    }

    const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${(event.rows[0] as Record<string, unknown>)["organizer_id"]}
    `);

    const organizerUserId = organizer.rows[0] ? (organizer.rows[0] as Record<string, unknown>)["user_id"] : undefined;
    if (!organizer.rows[0] || organizerUserId !== context.userId) {
      return { authorized: false, error: "Not organizer of this event" };
    }
  }
  return { authorized: true };
}

export async function requireAdmin(context: AuthContext | undefined) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const roles = await database.execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${context.userId}
  `);

  const hasAdmin = roles.rows?.some((r: Record<string, unknown>) => r["role"] === "admin");
  if (!hasAdmin) {
    return { authorized: false, error: "Admin access required" };
  }
  return { authorized: true };
}

export async function requireOrderOwnership(context: AuthContext | undefined, orderId: string) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const order = await database.execute(sql`
    SELECT user_id FROM orders WHERE id = ${orderId}
  `);

  if (!order.rows[0]) {
    return { authorized: false, error: "Order not found" };
  }

  const orderUserId = (order.rows[0] as Record<string, unknown>)["user_id"];
  if (orderUserId !== context.userId) {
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
  if (!context?.userId) {
    return { organizerId: null, error: "Authentication required" };
  }
  const database = assertDb();
  if (eventId) {
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}
    `);

    if (!event.rows[0]) {
      return { organizerId: null, error: "Event not found" };
    }

    const organizerId = (event.rows[0] as Record<string, unknown>)["organizer_id"];
    if (organizerId) {
      return { organizerId: organizerId as string };
    }
  }

  const organizer = await database.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${context.userId}
  `);

  if (!organizer.rows[0]) {
    return { organizerId: null, error: "Organizer record not found" };
  }
  const organizerId = (organizer.rows[0] as Record<string, unknown>)["id"];
  return { organizerId: organizerId as string };
}

export async function getUserRoles(
  context: AuthContext | undefined,
): Promise<{ roles: string[]; error?: string }> {
  if (!context?.userId) {
    return { roles: [], error: "Authentication required" };
  }
  const database = assertDb();
  const roles = await database.execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${context.userId}
  `);

  return { roles: roles.rows.map((r: Record<string, unknown>) => r["role"] as string) };
}

export async function requireOrganizerOwnership(
  context: AuthContext | undefined,
  eventId?: string,
) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  if (eventId) {
    const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}
    `);

    if (!event.rows[0]) {
      return { authorized: false, error: "Event not found" };
    }

    const eventOrganizerId = (event.rows[0] as Record<string, unknown>)["organizer_id"];
    const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${eventOrganizerId}
    `);

    const organizerUserId = organizer.rows[0] ? (organizer.rows[0] as Record<string, unknown>)["user_id"] : undefined;
    if (!organizer.rows[0] || organizerUserId !== context.userId) {
      return { authorized: false, error: "Not organizer owner" };
    }
  }
  return { authorized: true };
}

export async function requireTicketOwnership(context: AuthContext | undefined, ticketId: string) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const database = assertDb();
  const ticket = await database.execute(sql`
    SELECT user_id FROM tickets WHERE id = ${ticketId}
  `);

  if (!ticket.rows[0]) {
    return { authorized: false, error: "Ticket not found" };
  }

  const ticketUserId = (ticket.rows[0] as Record<string, unknown>)["user_id"];
  if (ticketUserId !== context.userId) {
    return { authorized: false, error: "Not ticket owner" };
  }
  return { authorized: true };
}