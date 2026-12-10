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

const DEMO_EVENT: Event = {
  id: "demo-1",
  name: "DETTY DECEMBER FEST — HYPE",
  slug: "detty-december-fest-hype",
  description:
    "The biggest Detty December festival experience. HYPE edition brings you the hottest Afrobeats artists, surprise guests, and non-stop energy. Lagos' premier December festival.",
  category: "Festival",
  banner_url: "/images/event-01-hype-18-dec-2026.jpg",
  starts_at: "2026-12-18T20:00:00.000Z",
  ends_at: "2026-12-18T23:59:00.000Z",
  venue: "Eko Convention Center",
  address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
  city: "Lagos",
  status: "published",
  is_featured: true,
  organizer_id: "org-1",
  ticket_types: [
    {
      id: "t1",
      name: "Early Bird",
      price_ngn: 25000,
      total_quantity: 100,
      reserved_quantity: 0,
      sold_quantity: 10,
      max_per_customer: 4,
      sales_start_at: null,
      sales_end_at: null,
    },
    {
      id: "t2",
      name: "Regular",
      price_ngn: 35000,
      total_quantity: 200,
      reserved_quantity: 0,
      sold_quantity: 25,
      max_per_customer: 4,
      sales_start_at: null,
      sales_end_at: null,
    },
    {
      id: "t3",
      name: "VIP",
      price_ngn: 75000,
      total_quantity: 50,
      reserved_quantity: 0,
      sold_quantity: 5,
      max_per_customer: 2,
      sales_start_at: null,
      sales_end_at: null,
    },
  ],
  organizers: {
    business_name: "DettyConnect Productions",
    contact_email: "events@dettyconnect.com",
    phone: "+234 800 123 4567",
    verification_status: "verified",
  },
};

const DEMO_EVENTS_MAP: Record<string, Event> = {
  "detty-december-fest-hype": {
    ...DEMO_EVENT,
    id: "demo-1",
    name: "DETTY DECEMBER FEST — HYPE",
    slug: "detty-december-fest-hype",
    banner_url: "/images/event-01-hype-18-dec-2026.jpg",
  },
  "detty-december-fest-dj-thinez": {
    ...DEMO_EVENT,
    id: "demo-2",
    name: "DETTY DECEMBER FEST — DJ THINEZ",
    slug: "detty-december-fest-dj-thinez",
    category: "Music",
    banner_url: "/images/event-02-dj-thinez-24-dec-2026.jpg",
    starts_at: "2026-12-24T22:00:00.000Z",
    ends_at: "2026-12-25T06:00:00.000Z",
    venue: "Lagos Oriental Hotel",
    address: "3 Lekki Rd, Lekki Phase 1",
  },
  "tongba-christmas-owambe": {
    ...DEMO_EVENT,
    id: "demo-3",
    name: "TONGBA CHRISTMAS — The Ultimate Christmas Owambé",
    slug: "tongba-christmas-owambe",
    category: "Festival",
    banner_url: "/images/event-03-tongba-christmas-25-dec-2026.jpg",
    starts_at: "2026-12-25T14:00:00.000Z",
    ends_at: "2026-12-25T23:59:00.000Z",
    venue: "Detty December Village",
    address: "Lagos, Nigeria",
  },
  "december-trademark-cebu": {
    ...DEMO_EVENT,
    id: "demo-4",
    name: "DECEMBER at Trademark Cebu",
    slug: "december-trademark-cebu",
    category: "Music",
    banner_url: "/images/event-04-trademark-cebu-28-dec.jpg",
    starts_at: "2026-12-28T22:00:00.000Z",
    ends_at: "2026-12-29T05:00:00.000Z",
    venue: "Trademark Cebu",
    address: "Cebu, Philippines",
    city: "Cebu",
  },
  "lagos-detty-december-campaign": {
    ...DEMO_EVENT,
    id: "demo-5",
    name: "Lagos Detty December Campaign",
    slug: "lagos-detty-december-campaign",
    category: "Festival",
    banner_url: "/images/event-05-lagos-dec-18-to-30-2026.jpg",
    starts_at: "2026-12-18T00:00:00.000Z",
    ends_at: "2026-12-30T23:59:00.000Z",
    venue: "Multiple venues across Lagos",
    address: "Lagos, Nigeria",
  },
};

export const getEventBySlug = createServerFn({ method: "POST" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    if (!db) {
      return DEMO_EVENTS_MAP[slug] ?? DEMO_EVENT;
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
      <Card className="border-border">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <AlertCircle className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">No tickets available</h3>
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
    <Card className="sticky top-24 border-border">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-lg">Select Tickets</CardTitle>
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
                "w-full text-left border rounded-sm p-4 transition-all cursor-pointer",
                isSelected
                  ? "border-foreground bg-secondary/40"
                  : "border-border hover:border-foreground/40",
              )}
              onClick={() => setSelectedTicket(ticket.id)}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                      isSelected
                        ? "border-foreground bg-foreground text-background"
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
                  className="h-8 w-8"
                  disabled={selectedQty <= 1 || isSubmitting}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [activeTicket.id]: Math.max(1, (prev[activeTicket.id] ?? 1) - 1),
                    }))
                  }
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </Button>
                <span className="w-8 text-center text-sm font-semibold">{selectedQty}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  disabled={selectedQty >= maxAllowed || isSubmitting}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [activeTicket.id]: Math.min(maxAllowed, (prev[activeTicket.id] ?? 1) + 1),
                    }))
                  }
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="font-semibold text-base text-foreground">
                {activeTicket.price_ngn === 0
                  ? "Free"
                  : `₦${(activeTicket.price_ngn * selectedQty).toLocaleString()}`}
              </span>
            </div>

            <Button
              className="w-full"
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

  const statusLabel = isUpcoming ? "Upcoming" : isOngoing ? "Live Now" : "Ended";

  const statusColor = isUpcoming
    ? "bg-primary/20 text-primary"
    : isOngoing
      ? "bg-primary/20 text-primary"
      : "bg-gray-100 text-muted-foreground";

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
        <div className="relative aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-sm bg-secondary">
          {event.banner_url ? (
            <img src={event.banner_url} alt={event.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <Ticket className="h-24 w-24 text-muted-foreground/40" />
            </div>
          )}
        </div>
      </div>

      <div className="dc-container py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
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
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {event.name}
                </h1>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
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

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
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

              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  About this event
                </h2>
                <p className="mt-3 max-w-prose whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              </div>

              {event.organizers && (
                <>
                  <Separator />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Presented By
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-base font-semibold text-foreground">
                        <span>{event.organizers.business_name}</span>
                        {event.organizers.verification_status === "verified" && (
                          <CheckCircle
                            className="h-4 w-4 text-foreground"
                            aria-label="Verified organizer"
                          />
                        )}
                      </p>
                    </div>
                    <a
                      href={`mailto:${event.organizers.contact_email}`}
                      className="text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                    >
                      Contact organizer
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
