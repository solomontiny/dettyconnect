import { createContext, useContext, DefaultModeContext } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type AuthContext = {
  userId: string | null;
  session: boolean;
  organizationId: string | null;
  supabase?: SupabaseClient<Database>;
  claims?: Record<string, unknown>;
};

export const AuthContextContext = createContext<AuthContext | undefined>(undefined);
export const useAuthContext = () => useContext(AuthContextContext);

import { supabase } from "@/integrations/supabase/client";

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
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();

    if (eventError || !event) {
      return { authorized: false, error: "Event not found" };
    }

    if (event.organizer_id !== context.userId) {
      return { authorized: false, error: "Not organizer of this event" };
    }
  }
  return { authorized: true };
}

export async function requireAdmin(context: AuthContext | undefined) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const { data: roles, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", context.userId);

  if (error || !roles?.some((r) => r.role === "admin")) {
    return { authorized: false, error: "Admin access required" };
  }
  return { authorized: true };
}

export async function requireOrderOwnership(context: AuthContext | undefined, orderId: string) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("user_id")
    .eq("id", orderId)
    .single();

  if (orderError || !order) {
    return { authorized: false, error: "Order not found" };
  }

  if (order.user_id !== context.userId) {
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
  if (eventId) {
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();

    if (eventError || !event) {
      return { organizerId: null, error: "Event not found" };
    }

    if (event.organizer_id) {
      return { organizerId: event.organizer_id };
    }
  }

  // Look up the organizer record for the current user
  const { data: organizer, error: orgError } = await supabase
    .from("organizers")
    .select("id")
    .eq("user_id", context.userId)
    .single();

  if (orgError || !organizer) {
    return { organizerId: null, error: "Organizer record not found" };
  }
  return { organizerId: organizer.id };
}

export async function getUserRoles(
  context: AuthContext | undefined,
): Promise<{ roles: string[]; error?: string }> {
  if (!context?.userId) {
    return { roles: [], error: "Authentication required" };
  }
  const { data: roles, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", context.userId);

  if (error) {
    return { roles: [], error: error.message };
  }
  return { roles: roles.map((r: { role: string }) => r.role) };
}

export async function requireOrganizerOwnership(
  context: AuthContext | undefined,
  eventId?: string,
) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  if (eventId) {
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();

    if (eventError || !event) {
      return { authorized: false, error: "Event not found" };
    }

    if (event.organizer_id !== context.userId) {
      return { authorized: false, error: "Not organizer owner" };
    }
  }
  return { authorized: true };
}

export async function requireTicketOwnership(context: AuthContext | undefined, ticketId: string) {
  if (!context?.userId) {
    return { authorized: false, error: "Authentication required" };
  }
  const { data: ticket, error: ticketError } = await supabase
    .from("tickets")
    .select("user_id")
    .eq("id", ticketId)
    .single();

  if (ticketError || !ticket) {
    return { authorized: false, error: "Ticket not found" };
  }

  if (ticket.user_id !== context.userId) {
    return { authorized: false, error: "Not ticket owner" };
  }
  return { authorized: true };
}
