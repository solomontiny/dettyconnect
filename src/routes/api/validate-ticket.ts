import { createServerRoute } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { createHash } from "node:crypto";

interface ValidateTicketRequest {
  ticketNumber: string;
  eventId: string;
  staffUserId?: string;
}

interface ValidateTicketResponse {
  valid: boolean;
  status: "valid" | "already_used" | "invalid" | "wrong_event";
  ticket?: {
    id: string;
    ticket_number: string;
    event_id: string;
    event_name: string;
    ticket_type: string;
    user_name: string;
  };
  message: string;
}

export const ServerRoute = createServerRoute({
  method: "POST",
  handler: async ({ request }) => {
    const authHeader = request.headers.get("authorization");
    const apiKey = process.env["CHECKIN_API_KEY"];

    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Server configuration error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!authHeader || authHeader !== `Bearer ${apiKey}`) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    let body: ValidateTicketRequest;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { ticketNumber, eventId, staffUserId } = body;

    if (!ticketNumber || !eventId) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { data: ticket, error: ticketError } = await supabaseAdmin
      .from("tickets")
      .select(
        `
        *,
        events (name),
        ticket_types (name),
        profiles (full_name)
      `,
      )
      .eq("ticket_number", ticketNumber)
      .single();

    if (ticketError || !ticket) {
      return new Response(
        JSON.stringify({
          valid: false,
          status: "invalid",
          message: "Ticket not found",
        } as ValidateTicketResponse),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    if (ticket.event_id !== eventId) {
      return new Response(
        JSON.stringify({
          valid: false,
          status: "wrong_event",
          message: "Ticket is for a different event",
        } as ValidateTicketResponse),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (ticket.status === "used") {
      const { data: existingCheckin } = await supabaseAdmin
        .from("event_checkins")
        .select("checked_in_at, staff_user_id")
        .eq("ticket_id", ticket.id)
        .single();

      return new Response(
        JSON.stringify({
          valid: false,
          status: "already_used",
          message: "Ticket already used",
          ticket: {
            id: ticket.id,
            ticket_number: ticket.ticket_number,
            event_id: ticket.event_id,
            event_name: ticket.events?.name || "",
            ticket_type: ticket.ticket_types?.name || "",
            user_name: ticket.profiles?.full_name || "",
          },
        } as ValidateTicketResponse),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    if (ticket.status !== "valid") {
      return new Response(
        JSON.stringify({
          valid: false,
          status: "invalid",
          message: `Ticket status: ${ticket.status}`,
        } as ValidateTicketResponse),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const { error: updateError } = await supabaseAdmin
      .from("tickets")
      .update({ status: "used" })
      .eq("id", ticket.id)
      .eq("status", "valid");

    if (updateError) {
      return new Response(
        JSON.stringify({
          valid: false,
          status: "invalid",
          message: "Failed to validate ticket",
        } as ValidateTicketResponse),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    await supabaseAdmin.from("event_checkins").insert({
      ticket_id: ticket.id,
      event_id: eventId,
      staff_user_id: staffUserId || null,
      result: "valid",
    });

    return new Response(
      JSON.stringify({
        valid: true,
        status: "valid",
        message: "Ticket validated successfully",
        ticket: {
          id: ticket.id,
          ticket_number: ticket.ticket_number,
          event_id: ticket.event_id,
          event_name: ticket.events?.name || "",
          ticket_type: ticket.ticket_types?.name || "",
          user_name: ticket.profiles?.full_name || "",
        },
      } as ValidateTicketResponse),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  },
});
