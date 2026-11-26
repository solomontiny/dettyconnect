import { Link, useParams, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  MapPin,
  Ticket,
  Clock,
  CheckCircle,
  AlertCircle,
  Share2,
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Loader2,
  ShieldCheck,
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
import { getAvailableTicketCount, type EventItem } from "@/lib/events";

interface Event extends EventItem {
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
    const authResult = await requireAuth(context as AuthContext | undefined);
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
  const now = new Date();
  const availableTickets = ticketTypes.filter((t) => {
    const salesStart = t.sales_start_at ? new Date(t.sales_start_at) : null;
    const salesEnd = t.sales_end_at ? new Date(t.sales_end_at) : null;
    if (salesStart && salesStart > now) return false;
    if (salesEnd && salesEnd < now) return false;
    return getAvailableTicketCount(t) > 0;
  });

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    availableTickets[0]?.id ?? null,
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!selectedTicketId && availableTickets[0]) {
      setSelectedTicketId(availableTickets[0].id);
    }
  }, [availableTickets, selectedTicketId]);

  const handleQuantityChange = (ticketId: string, delta: number) => {
    const ticket = availableTickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    const available = getAvailableTicketCount(ticket);
    const maxAllowed = Math.max(1, Math.min(ticket.max_per_customer || 10, available));
    const current = quantities[ticketId] ?? 1;
    const next = Math.max(1, Math.min(maxAllowed, current + delta));
    setQuantities((prev) => ({ ...prev, [ticketId]: next }));
  };

  if (availableTickets.length === 0) {
    return (
      <div className="rounded-sm border border-border bg-background p-6">
        <div className="py-6 text-center">
          <AlertCircle
            className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60"
            aria-hidden="true"
          />
          <h2 className="font-display text-2xl font-bold text-foreground">No Tickets Available</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            This event is currently sold out or ticket sales have not opened yet.
          </p>
        </div>
      </div>
    );
  }

  const activeTicket =
    availableTickets.find((t) => t.id === selectedTicketId) ?? availableTickets[0]!;
  const activeQuantity = quantities[activeTicket.id] ?? 1;
  const subtotal = activeTicket.price_ngn * activeQuantity;
  const maxForActive = Math.max(
    1,
    Math.min(activeTicket.max_per_customer || 10, getAvailableTicketCount(activeTicket)),
  );

  const handleCheckout = async () => {
    setIsSubmitting(true);
    try {
      const result = await createOrder({
        data: {
          eventId: event.id,
          ticketTypeId: activeTicket.id,
          quantity: activeQuantity,
        },
      });
      toast.success("Order created! Redirecting to payment...");
      window.location.href = `/checkout/${result.orderId}`;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create order");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-sm border border-border bg-background p-6">
      <div className="border-b border-border pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Tickets
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground">
          Select Your Pass
        </h2>
      </div>

      <div className="mt-5 space-y-3" role="radiogroup" aria-label="Ticket tiers">
        {availableTickets.map((ticket) => {
          const isSelected = activeTicket.id === ticket.id;
          const remaining = getAvailableTicketCount(ticket);

          return (
            <button
              key={ticket.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedTicketId(ticket.id)}
              className={cn(
                "dc-interactive flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 text-left",
                isSelected
                  ? "border-foreground bg-secondary/50"
                  : "border-border bg-background hover:border-foreground/40",
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isSelected
                      ? "border-foreground bg-foreground text-background"
                      : "border-input bg-background",
                  )}
                >
                  {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-background" />}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{ticket.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {remaining} remaining
                    {ticket.max_per_customer > 0 && ` · Max ${ticket.max_per_customer} per order`}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-sm font-semibold text-foreground">
                {ticket.price_ngn === 0 ? "Free" : `₦${ticket.price_ngn.toLocaleString()}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
        <span className="text-sm font-medium text-foreground">Quantity</span>
        <div className="inline-flex items-center rounded-sm border border-border bg-background">
          <button
            type="button"
            onClick={() => handleQuantityChange(activeTicket.id, -1)}
            disabled={activeQuantity <= 1 || isSubmitting}
            aria-label="Decrease ticket quantity"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-foreground">
            {activeQuantity}
          </span>
          <button
            type="button"
            onClick={() => handleQuantityChange(activeTicket.id, 1)}
            disabled={activeQuantity >= maxForActive || isSubmitting}
            aria-label="Increase ticket quantity"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-2 border-t border-border pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {activeTicket.name} × {activeQuantity}
          </span>
          <span className="font-semibold text-foreground">
            {subtotal === 0 ? "Free" : `₦${subtotal.toLocaleString()}`}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Upfront pricing. Instant QR ticket delivery after confirmation.
        </p>
      </div>

      <Button
        type="button"
        className="mt-5 h-12 w-full rounded-sm text-sm font-semibold"
        size="lg"
        onClick={handleCheckout}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
            Reserving tickets...
          </>
        ) : (
          <>
            <Ticket className="mr-2 h-4 w-4" aria-hidden="true" />
            {subtotal === 0 ? "Claim Free Ticket" : `Get Tickets · ₦${subtotal.toLocaleString()}`}
          </>
        )}
      </Button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Verified entry powered by DETTYCONNECT</span>
      </div>
    </div>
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

  const handleShare = async () => {
    if (!event) return;
    try {
      if (navigator.share) {
        await navigator.share({
          title: event.name,
          text: `${event.name} at ${event.venue}, ${event.city}`,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Event link copied to clipboard");
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        toast.error("Unable to share link");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="py-10 md:py-14">
        <div className="dc-container space-y-8">
          <div className="h-4 w-28 animate-pulse rounded-xs bg-secondary" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 space-y-6">
              <div className="aspect-[16/10] w-full animate-pulse rounded-sm bg-secondary" />
              <div className="h-10 w-3/4 animate-pulse rounded-xs bg-secondary" />
              <div className="h-5 w-1/2 animate-pulse rounded-xs bg-secondary" />
              <div className="h-32 w-full animate-pulse rounded-xs bg-secondary" />
            </div>
            <div className="lg:col-span-5">
              <div className="h-96 w-full animate-pulse rounded-sm bg-secondary" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="py-20">
        <div className="dc-container max-w-lg text-center">
          <AlertCircle
            className="mx-auto mb-4 h-12 w-12 text-muted-foreground/60"
            aria-hidden="true"
          />
          <h1 className="font-display text-3xl font-bold text-foreground">Event Not Found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The event you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link to="/discover" className="mt-6 inline-block">
            <Button variant="outline" className="gap-2">
              Browse Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const now = new Date();
  const startsAt = new Date(event.starts_at);
  const endsAt = event.ends_at ? new Date(event.ends_at) : null;
  const isUpcoming = startsAt > now;
  const isOngoing = startsAt <= now && (!endsAt || endsAt > now);

  const statusLabel = isUpcoming ? "Upcoming" : isOngoing ? "Live Now" : "Ended";

  return (
    <div className="py-8 md:py-12">
      <div className="dc-container dc-animate-in">
        <Link
          to="/discover"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Discover
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7 space-y-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary">
              {event.banner_url ? (
                <img
                  src={event.banner_url}
                  alt={event.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-foreground p-8 text-background">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-background/60">
                    {event.category} · {event.city}
                  </span>
                  <p className="font-display text-4xl sm:text-5xl font-bold leading-none">
                    {event.name}
                  </p>
                  <span className="text-sm text-background/70">{event.venue}</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-xs bg-foreground px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-background">
                    {statusLabel}
                  </span>
                  <span className="inline-flex items-center rounded-xs border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                    {event.category}
                  </span>
                  {event.is_featured && (
                    <span className="inline-flex items-center rounded-xs border border-border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Featured
                    </span>
                  )}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="gap-1.5"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share
                </Button>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-[0.98] tracking-tight text-foreground">
                {event.name}
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Date &amp; Time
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

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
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
