import { Link, useParams, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  MapPin,
  Ticket,
  Clock,
  CheckCircle,
  AlertCircle,
  Share2,
  Heart,
  Loader2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

interface Event {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  banner_url: string | null;
  starts_at: string;
  ends_at: string | null;
  venue: string;
  address: string;
  city: string;
  status: string;
  is_featured: boolean;
  organizer_id: string;
  ticket_types: Array<{
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
    max_per_customer: number;
    sales_start_at: string | null;
    sales_end_at: string | null;
  }>;
  organizers: {
    business_name: string;
    contact_email: string;
    phone: string | null;
    verification_status: string;
  } | null;
}

export const getEventBySlug = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity, max_per_customer, sales_start_at, sales_end_at),
        organizers (business_name, contact_email, phone, verification_status)
      `,
      )
      .eq("slug", slug)
      .single();

    if (error) throw error;
    return data as Event;
  });

export const createOrder = createServerFn({ method: "POST" })
  .validator((data: { eventId: string; ticketTypeId: string; quantity: number }) => data)
  .handler(async ({ data, context }) => {
    const { eventId, ticketTypeId, quantity } = data;
    const userId = context?.userId;

    if (!userId) {
      throw new Error("Authentication required");
    }

    const { data: ticketType, error: ttError } = await supabase
      .from("ticket_types")
      .select("*")
      .eq("id", ticketTypeId)
      .single();

    if (ttError || !ticketType) {
      throw new Error("Ticket type not found");
    }

    if (quantity > ticketType.max_per_customer) {
      throw new Error(`Maximum ${ticketType.max_per_customer} tickets per customer`);
    }

    if (ticketType.total_quantity < quantity) {
      throw new Error("Not enough tickets available");
    }

    const amount = ticketType.price_ngn * quantity;
    const transactionRef = `DC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: userId,
        event_id: eventId,
        quantity,
        amount_ngn: amount,
        transaction_reference: transactionRef,
        payment_status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      throw new Error("Failed to create order");
    }

    const { error: itemError } = await supabase.from("order_items").insert({
      order_id: order.id,
      ticket_type_id: ticketTypeId,
      quantity,
      unit_price_ngn: ticketType.price_ngn,
    });

    if (itemError) {
      await supabase.from("orders").delete().eq("id", order.id);
      throw new Error("Failed to create order items");
    }

    return { orderId: order.id, transactionReference: transactionRef, amount };
  });

function TicketSelector({
  event,
  ticketTypes,
}: {
  event: Event;
  ticketTypes: Event["ticket_types"];
}) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQuantityChange = (ticketId: string, delta: number) => {
    const ticket = ticketTypes.find((t) => t.id === ticketId);
    if (!ticket) return;
    const current = quantities[ticketId] || 1;
    const next = Math.max(1, Math.min(ticket.max_per_customer, current + delta));
    setQuantities((prev) => ({ ...prev, [ticketId]: next }));
  };

  const availableTickets = ticketTypes.filter((t) => {
    const now = new Date();
    const salesStart = t.sales_start_at ? new Date(t.sales_start_at) : null;
    const salesEnd = t.sales_end_at ? new Date(t.sales_end_at) : null;
    if (salesStart && salesStart > now) return false;
    if (salesEnd && salesEnd < now) return false;
    return t.total_quantity > 0;
  });

  if (availableTickets.length === 0) {
    return (
      <Card className="border-destructive/50">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <AlertCircle className="h-12 w-12 text-destructive/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">No tickets available</h3>
            <p className="text-muted-foreground mt-1">
              This event is either sold out or ticket sales haven't started yet.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Select Tickets</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {availableTickets.map((ticket) => (
          <div
            key={ticket.id}
            className={cn(
              "border rounded-lg p-4 transition-all",
              selectedTicket === ticket.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50",
            )}
            onClick={() => setSelectedTicket(ticket.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                    selectedTicket === ticket.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border",
                  )}
                >
                  {selectedTicket === ticket.id && <CheckCircle className="h-3.5 w-3.5" />}
                </div>
                <div>
                  <p className="font-medium">{ticket.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {ticket.price_ngn === 0 ? "Free" : `₦${ticket.price_ngn.toLocaleString()}`}
                    {ticket.total_quantity > 0 && ` • ${ticket.total_quantity} left`}
                  </p>
                </div>
              </div>
            </div>

            {selectedTicket === ticket.id && (
              <div className="mt-4 flex items-center justify-end gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuantityChange(ticket.id, -1);
                  }}
                  disabled={quantities[ticket.id] <= 1}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </Button>
                <span className="w-8 text-center font-medium">{quantities[ticket.id] || 1}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuantityChange(ticket.id, 1);
                  }}
                  disabled={
                    (quantities[ticket.id] || 1) >= ticket.max_per_customer ||
                    (quantities[ticket.id] || 1) >= ticket.total_quantity
                  }
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </Button>
                <span className="text-sm text-muted-foreground">
                  Max: {ticket.max_per_customer}
                </span>
              </div>
            )}
          </div>
        ))}

        {selectedTicket && (
          <div className="border-t pt-4">
            <Button
              className="w-full"
              size="lg"
              onClick={async () => {
                const ticket = availableTickets.find((t) => t.id === selectedTicket);
                if (!ticket) return;

                try {
                  const result = await createOrder({
                    eventId: event.id,
                    ticketTypeId: selectedTicket,
                    quantity: quantities[selectedTicket] || 1,
                  });
                  toast.success("Order created! Redirecting to payment...");
                  window.location.href = `/checkout/${result.orderId}`;
                } catch (error) {
                  toast.error(error instanceof Error ? error.message : "Failed to create order");
                }
              }}
              disabled={false}
            >
              <Ticket className="mr-2 h-4 w-4" />
              Continue to Payment
              {(quantities[selectedTicket] || 1) > 1 &&
                ` (${quantities[selectedTicket] || 1} tickets)`}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EventDetailPage() {
  const params = useParams({ from: "/events/$slug", strict: true });
  const { slug } = params;

  const {
    data: event,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["event", slug],
    queryFn: () => getEventBySlug(slug),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="aspect-video bg-muted rounded-xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-6 bg-muted rounded w-1/3" />
              <div className="h-4 bg-muted rounded" />
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-32 bg-muted rounded" />
            </div>
            <div className="space-y-4">
              <div className="h-64 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertCircle className="h-16 w-16 text-destructive/50 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Event Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/discover">
          <Button variant="outline" className="gap-2">
            <ArrowRight className="h-4 w-4 rotate-180" />
            Browse Events
          </Button>
        </Link>
      </div>
    );
  }

  const now = new Date();
  const startsAt = new Date(event.starts_at);
  const endsAt = event.ends_at ? new Date(event.ends_at) : null;
  const isUpcoming = startsAt > now;
  const isOngoing = startsAt <= now && (!endsAt || endsAt > now);
  const isPast = endsAt && endsAt <= now;

  const statusConfig = isUpcoming
    ? { label: "Upcoming", color: "bg-blue-500/10 text-blue-500", icon: Clock }
    : isOngoing
      ? { label: "Live Now", color: "bg-green-500/10 text-green-500", icon: CheckCircle }
      : { label: "Ended", color: "bg-muted text-muted-foreground", icon: AlertCircle };

  return (
    <div className="min-h-screen">
      <div className="relative aspect-video md:aspect-[16/9] max-h-[600px] overflow-hidden">
        {event.banner_url ? (
          <img src={event.banner_url} alt={event.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-accent/20">
            <Ticket className="h-24 w-24 text-muted-foreground/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={statusConfig.color}>{statusConfig.label}</Badge>
              <Badge variant="secondary">{event.category}</Badge>
              {event.is_featured && (
                <Badge className="bg-amber-500 text-amber-500-foreground flex items-center gap-1">
                  <span className="text-[10px]">★</span> Featured
                </Badge>
              )}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">{event.name}</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4">About this Event</h2>
              <div className="prose prose-invert max-w-none text-muted-foreground">
                <p className="whitespace-pre-wrap">{event.description}</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4">Event Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-card rounded-lg border">
                  <Calendar className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Date & Time</p>
                    <p className="text-sm text-muted-foreground">
                      {format(startsAt, "EEEE, MMMM d, yyyy")} {format(startsAt, "h:mm a")} -{" "}
                      {endsAt ? format(endsAt, "h:mm a") : "TBA"}
                    </p>
                    {endsAt && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {format(endsAt, "EEEE, MMMM d, yyyy")}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-card rounded-lg border">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Venue</p>
                    <p className="text-sm text-muted-foreground">{event.venue}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.address}, {event.city}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {event.organizers && (
              <section>
                <h2 className="text-xl font-bold mb-4">Organizer</h2>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{event.organizers.business_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {event.organizers.contact_email}
                        </p>
                        {event.organizers.phone && (
                          <p className="text-sm text-muted-foreground">{event.organizers.phone}</p>
                        )}
                        <Badge variant="secondary" className="mt-2 capitalize">
                          {event.organizers.verification_status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}
          </div>

          <div className="lg:col-span-1">
            <TicketSelector event={event} ticketTypes={event.ticket_types} />

            <Card className="mt-6">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full gap-2 justify-center"
                    onClick={() =>
                      navigator.share?.({ title: event.name, url: window.location.href })
                    }
                  >
                    <Share2 className="h-4 w-4" />
                    Share Event
                  </Button>
                  <Button variant="ghost" className="w-full gap-2 justify-center">
                    <Heart className="h-4 w-4" />
                    Save Event
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}

export const Route = createFileRoute("/events/$slug")({
  component: EventDetailPage,
  validateSearch: z.object({}),
});
