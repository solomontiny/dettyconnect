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
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { requireAuth, assertAuthorized, type AuthContext } from "@/lib/authz";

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
    reserved_quantity: number;
    sold_quantity: number;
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
        ticket_types (id, name, price_ngn, total_quantity, reserved_quantity, sold_quantity, max_per_customer, sales_start_at, sales_end_at),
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
    const authResult = requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const { eventId, ticketTypeId, quantity } = data;
    const userId = context!.userId;

    // Atomic order creation with inventory reservation via database RPC
    const { data: rpcResult, error: rpcError } = await supabase.rpc("create_order_with_inventory", {
      p_user_id: userId,
      p_event_id: eventId,
      p_ticket_type_id: ticketTypeId,
      p_quantity: quantity,
    });

    if (rpcError) {
      console.error("[createOrder] RPC error:", rpcError);
      throw new Error("Failed to create order");
    }

    const result = rpcResult as {
      success: boolean;
      message?: string;
      order_id?: string;
      transaction_reference?: string;
      amount?: number;
    };

    if (!result.success) {
      throw new Error(result.message || "Failed to create order");
    }

    return {
      orderId: result.order_id,
      transactionReference: result.transaction_reference,
      amount: result.amount,
    };
  });

function TicketSelector({
  event,
  ticketTypes,
}: {
  event: Event;
  ticketTypes: Event["ticket_types"];
}) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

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
    const available = t.total_quantity - t.reserved_quantity - t.sold_quantity;
    return available > 0;
  });

  if (availableTickets.length === 0) {
    return (
      <Card className="border-primary/20">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <AlertCircle className="h-12 w-12 text-primary/30 mx-auto mb-4" />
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
    <Card className="h-full overflow-hidden transition-all hover:shadow-xl group">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {event.banner_url ? (
          <img
            src={event.banner_url}
            alt={event.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <Sparkles className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute top-2 left-2 flex gap-1">
          <Badge className="bg-primary/90 text-primary-foreground">{event.category}</Badge>
          {event.is_featured && (
            <Badge className="bg-primary/50 text-primary flex items-center gap-1">
              <Star className="h-3 w-3" /> Featured
            </Badge>
          )}
        </div>
        {event.ticket_types.some((t) => t.price_ngn > 0) && (
          <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium">
            From ₦{Math.min(...event.ticket_types.map((t) => t.price_ngn)).toLocaleString()}
          </div>
        )}
      </div>
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-lg">Select Tickets</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {availableTickets.map((ticket) => (
          <div
            key={ticket.id}
            className="border rounded-lg p-4 transition-all hover:border-primary/50"
            onClick={() => setSelectedTicket(ticket.id)}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-5 h-5 rounded border-2 flex items-center justify-center transition-colors"
                className={cn(
                  "border-primary bg-primary text-primary-foreground",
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
                  {ticket.total_quantity > 0 &&
                    ` • ${ticket.total_quantity - ticket.reserved_quantity - ticket.sold_quantity} left`}
                </p>
              </div>
            </div>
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
                    quantity: 1,
                  });
                  toast.success("Order created! Redirecting to payment...");
                  window.location.href = `/checkout/${result.orderId}`;
                } catch (error) {
                  toast.error(error instanceof Error ? error.message : "Failed to create order");
                }
              }}
              disabled={false}
            >
              <Ticket className="mr-2 h-4 w-4" /> Continue to Payment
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
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="space-y-8">
          <div className="aspect-[4/3] md:aspect-[16/9] rounded-xl bg-gray-100 overflow-hidden mx-auto">
            <div className="h-64 bg-gray-100" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="h-6 bg-gray-100 rounded w-1/3" />
                <div className="h-4 bg-gray-100 rounded" />
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-64 bg-gray-100 rounded" />
              </div>
              <div className="space-y-4">
                <div className="h-64 bg-gray-100 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertCircle className="h-16 w-16 text-primary/30 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-primary">Event Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/discover">
          <Button variant="outline" className="gap-2">
            <ArrowRight className="h-4 w-4" /> Browse Events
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

  const statusLabel = isUpcoming
    ? "Upcoming"
    : isOngoing
      ? "Live Now"
      : "Ended";

  const statusColor = isUpcoming
    ? "bg-primary/20 text-primary"
    : isOngoing
      ? "bg-primary/20 text-primary"
      : "bg-gray-100 text-muted-foreground";

  return (
    <div className="min-h-screen bg-background">
      <div className="relative aspect-[4/3] md:aspect-[16/9] max-h-[500px] overflow-hidden">
        {event.banner_url ? (
          <img src={event.banner_url} alt={event.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <Ticket className="h-24 w-24 text-muted-foreground/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={statusColor} variant="secondary">
                {statusLabel}
              </Badge>
              <Badge variant="secondary">{event.category}</Badge>
              {event.is_featured && (
                <Badge className="bg-primary/20 text-primary flex items-center gap-1">
                  <Star className="h-3 w-3" /> Featured
                </Badge>
              )}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{event.name}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/events/$slug")({
  head: () => ({
    meta: [
      { title: "Event Details | DETTYCONNECT" },
      {
        name: "description",
        content: "Explore event details, venue information, and ticket options on DETTYCONNECT.",
      },
      { property: "og:title", content: "Event Details | DETTYCONNECT" },
      {
        property: "og:description",
        content: "Explore event details, venue information, and ticket options on DETTYCONNECT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventDetailPage,
  validateSearch: z.object({}),
});