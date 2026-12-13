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
  Minus,
  Plus,
  Loader2,
  ArrowLeft,
  ArrowRight,
  Star,
  Share2,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { requireAuth, assertAuthorized, extractAuthUserId, type AuthContext } from "@/lib/authz";
import { db } from "@/lib/db-http";
import {
  getEventBySlug as fetchEventBySlugFromDb,
  createOrderWithInventory,
} from "@/lib/neon-queries";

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

interface OrderResult {
  success: boolean;
  message?: string;
  order_id?: string;
  transaction_reference?: string;
  amount?: number;
}

export const getEventBySlug = createServerFn({ method: "POST" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    if (!db) {
      return null;
    }

    try {
      const event = await fetchEventBySlugFromDb(slug);
      return event;
    } catch (error) {
      console.error("[getEventBySlug] Error:", error);
      return null;
    }
  });

export const createOrder = createServerFn({ method: "POST" })
  .validator(
    z.object({
      eventId: z.string().min(1),
      ticketTypeId: z.string().min(1),
      quantity: z.number().int().min(1).max(20),
    }),
  )
  .handler(async ({ data, context }) => {
    const authResult = await requireAuth(context as AuthContext | undefined);
    assertAuthorized(authResult);

    const authUserId = extractAuthUserId(context);
    if (!authUserId) throw new Error("Authentication required");

    const { eventId, ticketTypeId, quantity } = data;
    const transactionReference = `dc_${crypto.randomUUID()}`;

    if (!db) {
      return {
        orderId: `demo-order-${Date.now()}`,
        transactionReference,
        amount: 0,
      };
    }

    const result = await createOrderWithInventory(
      authUserId,
      eventId,
      ticketTypeId,
      quantity,
      transactionReference,
    );

    if (!result.success || !result.order_id) {
      throw new Error(result.message || "Failed to create order");
    }

    return {
      orderId: result.order_id,
      transactionReference,
      amount: result.amount_ngn ?? 0,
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
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      <Card className="border-border shadow-lg sticky top-24">
        <CardContent className="pt-6">
          <div className="text-center py-10">
            <div className="mb-4 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-muted-foreground/50" />
              </div>
            </div>
            <h3 className="font-display text-lg font-semibold">No tickets available</h3>
            <p className="text-muted-foreground mt-1 text-sm">
              This event is either sold out or ticket sales haven&apos;t started yet.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const activeTicket = availableTickets.find((t) => t.id === selectedTicket) ?? null;
  const selectedQty = activeTicket ? (quantities[activeTicket.id] ?? 1) : 1;
  const maxAllowed = activeTicket
    ? Math.max(
        1,
        Math.min(
          activeTicket.max_per_customer || 10,
          activeTicket.total_quantity - activeTicket.reserved_quantity - activeTicket.sold_quantity,
        ),
      )
    : 1;

  return (
    <Card className="sticky top-24 border-border shadow-xl bg-white/95 backdrop-blur-sm">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Ticket className="h-5 w-5 text-primary" />
          Select Tickets
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-5 space-y-4">
        {availableTickets.map((ticket) => {
          const isSelected = selectedTicket === ticket.id;
          const remaining = ticket.total_quantity - ticket.reserved_quantity - ticket.sold_quantity;
          return (
            <button
              key={ticket.id}
              type="button"
              className={cn(
                "w-full text-left border-2 rounded-xl p-4 transition-all cursor-pointer",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-secondary/30",
              )}
              onClick={() => setSelectedTicket(ticket.id)}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border",
                    )}
                  >
                    {isSelected && <CheckCircle className="h-3.5 w-3.5" />}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{ticket.name}</p>
                    <p className="text-xs text-muted-foreground">{remaining} left</p>
                  </div>
                </div>
                <span className="font-semibold text-sm text-foreground">
                  {ticket.price_ngn === 0 ? "Free" : `₦${ticket.price_ngn.toLocaleString()}`}
                </span>
              </div>
            </button>
          );
        })}

        {activeTicket && (
          <div className="border-t border-border pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Quantity</span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-9 w-9"
                  disabled={selectedQty <= 1 || isSubmitting}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [activeTicket.id]: Math.max(1, (prev[activeTicket.id] ?? 1) - 1),
                    }))
                  }
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-10 text-center text-sm font-semibold bg-secondary/50 px-2 py-1 rounded">
                  {selectedQty}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-9 w-9"
                  disabled={selectedQty >= maxAllowed || isSubmitting}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [activeTicket.id]: Math.min(maxAllowed, (prev[activeTicket.id] ?? 1) + 1),
                    }))
                  }
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm p-3 bg-secondary/30 rounded-lg">
              <span className="text-muted-foreground">Total</span>
              <span className="font-semibold text-base text-foreground">
                {activeTicket.price_ngn === 0
                  ? "Free"
                  : `₦${(activeTicket.price_ngn * selectedQty).toLocaleString()}`}
              </span>
            </div>

            <Button
              className="w-full gap-2"
              size="lg"
              disabled={isSubmitting}
              onClick={async () => {
                setIsSubmitting(true);
                try {
                  const result = await createOrder({
                    data: {
                      eventId: event.id,
                      ticketTypeId: activeTicket.id,
                      quantity: selectedQty,
                    },
                  });
                  toast.success("Order created! Redirecting to payment...");
                  window.location.href = `/checkout/${result.orderId}`;
                } catch (error) {
                  toast.error(error instanceof Error ? error.message : "Failed to create order");
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating order...
                </>
              ) : (
                <>
                  <Ticket className="mr-2 h-4 w-4" /> Continue to Payment
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EventDetailPage() {
  const [bannerFailed, setBannerFailed] = useState(false);
  const params = useParams({ from: "/events/$slug", strict: true });
  const { slug } = params;

  const {
    data: event,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["event", slug],
    queryFn: () => getEventBySlug({ data: slug }),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="dc-container pt-6 pb-4">
        <Link
          to="/discover"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to events
        </Link>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="dc-container py-16 text-center">
        <div className="mb-4 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-muted-foreground/50" />
          </div>
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">Event Not Found</h1>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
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

  const statusLabel = isUpcoming ? "Upcoming" : isOngoing ? "Live Now" : "Ended";

  const statusConfig = isUpcoming
    ? { variant: "default" as const, className: "bg-primary/10 text-primary border-primary/20" }
    : isOngoing
      ? {
          variant: "default" as const,
          className:
            "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
        }
      : {
          variant: "outline" as const,
          className:
            "bg-gray-100 text-muted-foreground border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700",
        };

  return (
    <div className="min-h-screen bg-background">
      <div className="dc-container pt-6 pb-4">
        <Link
          to="/discover"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to events
        </Link>
      </div>

      <div className="dc-container">
        <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl bg-secondary">
          {event.banner_url && !bannerFailed ? (
            <img
              src={event.banner_url}
              alt={event.name}
              className="w-full h-full object-cover"
              onError={() => setBannerFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
              <Ticket className="h-24 w-24 text-muted-foreground/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className={statusConfig.className} variant={statusConfig.variant}>
                {statusLabel}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {event.category}
              </Badge>
              {event.is_featured && (
                <Badge className="bg-amber-600/90 text-white border-amber-500/50 flex items-center gap-1">
                  <Star className="h-3 w-3" /> Featured
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="dc-container py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  {event.name}
                </h1>
                <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl">
                  {event.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2">
                <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Date & Time
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {format(startsAt, "EEEE, MMMM d, yyyy")}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {format(startsAt, "h:mm a")}
                        {endsAt ? ` – ${format(endsAt, "h:mm a")}` : ""}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-secondary/30 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Venue
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">{event.venue}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {event.address ? `${event.address}, ${event.city}` : event.city}
                    </p>
                  </div>
                </div>
              </div>

              {event.organizers && (
                <>
                  <Separator className="my-4" />
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4 bg-secondary/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Ticket className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          Presented By
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-base font-semibold text-foreground">
                          <span>{event.organizers.business_name}</span>
                          {event.organizers.verification_status === "verified" && (
                            <CheckCircle
                              className="h-4 w-4 text-green-500"
                              aria-label="Verified organizer"
                            />
                          )}
                        </p>
                      </div>
                    </div>
                    <a
                      href={`mailto:${event.organizers.contact_email}`}
                      className="text-sm font-medium text-primary hover:text-primary/80 underline underline-offset-2 transition-colors flex items-center gap-1.5"
                    >
                      Contact organizer
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </>
              )}
            </div>

            <div className="lg:col-span-1">
              <TicketSelector event={event} ticketTypes={event.ticket_types} />
            </div>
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
