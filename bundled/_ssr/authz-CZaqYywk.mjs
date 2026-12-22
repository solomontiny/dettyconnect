import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
(0, /* @__PURE__ */ __toESM(require_react()).createContext)(void 0);
async function requireAuth(context) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  return { authorized: true };
}
async function requireOrganizer(context, eventId) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  if (eventId) {
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();
    if (eventError || !event)
      return {
        authorized: false,
        error: "Event not found",
      };
    if (event.organizer_id !== context.userId)
      return {
        authorized: false,
        error: "Not organizer of this event",
      };
  }
  return { authorized: true };
}
async function requireAdmin(context) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  const { data: roles, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", context.userId);
  if (error || !roles?.some((r) => r.role === "admin"))
    return {
      authorized: false,
      error: "Admin access required",
    };
  return { authorized: true };
}
async function requireOrderOwnership(context, orderId) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("user_id")
    .eq("id", orderId)
    .single();
  if (orderError || !order)
    return {
      authorized: false,
      error: "Order not found",
    };
  if (order.user_id !== context.userId)
    return {
      authorized: false,
      error: "Not order owner",
    };
  return { authorized: true };
}
function assertAuthorized(result) {
  if (!result.authorized) throw new Error(result.error ?? "Unauthorized");
}
async function getOrganizerId(context, eventId) {
  if (!context?.userId)
    return {
      organizerId: null,
      error: "Authentication required",
    };
  if (eventId) {
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();
    if (eventError || !event)
      return {
        organizerId: null,
        error: "Event not found",
      };
    if (event.organizer_id) return { organizerId: event.organizer_id };
  }
  const { data: organizer, error: orgError } = await supabase
    .from("organizers")
    .select("id")
    .eq("user_id", context.userId)
    .single();
  if (orgError || !organizer)
    return {
      organizerId: null,
      error: "Organizer record not found",
    };
  return { organizerId: organizer.id };
}
async function requireOrganizerOwnership(context, eventId) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  if (eventId) {
    const { data: event, error: eventError } = await supabase
      .from("events")
      .select("organizer_id")
      .eq("id", eventId)
      .single();
    if (eventError || !event)
      return {
        authorized: false,
        error: "Event not found",
      };
    if (event.organizer_id !== context.userId)
      return {
        authorized: false,
        error: "Not organizer owner",
      };
  }
  return { authorized: true };
}
async function requireTicketOwnership(context, ticketId) {
  if (!context?.userId)
    return {
      authorized: false,
      error: "Authentication required",
    };
  const { data: ticket, error: ticketError } = await supabase
    .from("tickets")
    .select("user_id")
    .eq("id", ticketId)
    .single();
  if (ticketError || !ticket)
    return {
      authorized: false,
      error: "Ticket not found",
    };
  if (ticket.user_id !== context.userId)
    return {
      authorized: false,
      error: "Not ticket owner",
    };
  return { authorized: true };
}
//#endregion
export {
  requireOrderOwnership as a,
  requireTicketOwnership as c,
  requireAuth as i,
  getOrganizerId as n,
  requireOrganizer as o,
  requireAdmin as r,
  requireOrganizerOwnership as s,
  assertAuthorized as t,
};
