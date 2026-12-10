import { db } from "./db-http";
import { sql } from "drizzle-orm";

export interface ValidateTicketResult {
  valid: boolean;
  status: "valid" | "already_used" | "invalid" | "wrong_event" | "unauthorized";
  message: string;
  ticket: {
    id: string;
    ticket_number: string;
    event_id: string;
    event_name: string;
    ticket_type: string;
    user_name: string;
  } | null;
}

export const validateTicket = async ({
  ticketNumber,
  eventId,
}: {
  ticketNumber: string;
  eventId: string;
}): Promise<ValidateTicketResult> => {
  if (!db) {
    return {
      valid: false,
      status: "invalid",
      message: "Database not configured",
      ticket: null,
    };
  }

  const result = await db.execute(sql`
    SELECT
      t.id,
      t.qr_code AS ticket_number,
      t.event_id,
      t.status,
      e.name as event_name,
      tt.name as ticket_type,
      p.full_name as user_name
    FROM tickets t
    JOIN events e ON e.id = t.event_id
    JOIN ticket_types tt ON tt.id = t.ticket_type_id
    JOIN profiles p ON p.id = t.user_id
    WHERE t.qr_code = ${ticketNumber}
  `);

  const ticket = result.rows[0] as
    | {
        id: string;
        ticket_number: string;
        event_id: string;
        status: string;
        event_name: string;
        ticket_type: string;
        user_name: string;
      }
    | undefined;

  if (!ticket) {
    return {
      valid: false,
      status: "invalid",
      message: "Ticket not found",
      ticket: null,
    };
  }

  if (ticket.event_id !== eventId) {
    return {
      valid: false,
      status: "wrong_event",
      message: "Ticket is for a different event",
      ticket: null,
    };
  }

  if (ticket.status === "used") {
    return {
      valid: false,
      status: "already_used",
      message: "Ticket already used",
      ticket: null,
    };
  }

  if (ticket.status !== "valid") {
    return {
      valid: false,
      status: "invalid",
      message: `Ticket status: ${ticket.status}`,
      ticket: null,
    };
  }

  return {
    valid: true,
    status: "valid",
    message: "Ticket validated successfully",
    ticket: {
      id: ticket.id,
      ticket_number: ticket.ticket_number,
      event_id: ticket.event_id,
      event_name: ticket.event_name,
      ticket_type: ticket.ticket_type,
      user_name: ticket.user_name,
    },
  };
};
