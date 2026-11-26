export const validateTicket = async ({
  ticketNumber,
  eventId,
}: {
  ticketNumber: string;
  eventId: string;
}) => {
  const { data: ticket, error: ticketError } = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/tickets`,
    {
      method: "GET",
      headers: {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    },
  )
    .then((res) => res.json())
    .then((data) => {
      return data.find((t: { ticket_number: string }) => t.ticket_number === ticketNumber);
    });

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
      event_name: ticket.events?.name || "",
      ticket_type: ticket.ticket_types?.name || "",
      user_name: ticket.profiles?.full_name || "",
    },
  };
};
