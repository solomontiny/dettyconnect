import { r as __toESM } from "./_runtime.mjs";
import { C as useParams, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./_ssr/createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./_ssr/button-S9c43_wp.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Toaster$1 } from "./_ssr/sonner-DoFKumIW.mjs";
import { t as Separator } from "./_ssr/separator-BVbJxk9W.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import {
  F as CircleCheckBig,
  G as ArrowLeft,
  I as CircleAlert,
  N as Clock,
  T as LoaderCircle,
  V as Calendar,
  W as ArrowRight,
  _ as Plus,
  b as MapPin,
  d as ShieldCheck,
  f as Share2,
  o as Ticket,
  v as Minus,
} from "./_libs/lucide-react.mjs";
import { t as format } from "./_libs/date-fns.mjs";
import { n as createOrder, r as getEventBySlug } from "./_slug-CVqk5iko.mjs";
import { a as getAvailableTicketCount } from "./_ssr/events-Ga2k0Jn8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CHzVj5i2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TicketSelector({ event, ticketTypes }) {
  const now = /* @__PURE__ */ new Date();
  const availableTickets = ticketTypes.filter((t) => {
    const salesStart = t.sales_start_at ? new Date(t.sales_start_at) : null;
    const salesEnd = t.sales_end_at ? new Date(t.sales_end_at) : null;
    if (salesStart && salesStart > now) return false;
    if (salesEnd && salesEnd < now) return false;
    return getAvailableTicketCount(t) > 0;
  });
  const [selectedTicketId, setSelectedTicketId] = (0, import_react.useState)(
    availableTickets[0]?.id ?? null,
  );
  const [quantities, setQuantities] = (0, import_react.useState)({});
  const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!selectedTicketId && availableTickets[0]) setSelectedTicketId(availableTickets[0].id);
  }, [availableTickets, selectedTicketId]);
  const handleQuantityChange = (ticketId, delta) => {
    const ticket = availableTickets.find((t) => t.id === ticketId);
    if (!ticket) return;
    const available = getAvailableTicketCount(ticket);
    const maxAllowed = Math.max(1, Math.min(ticket.max_per_customer || 10, available));
    const current = quantities[ticketId] ?? 1;
    const next = Math.max(1, Math.min(maxAllowed, current + delta));
    setQuantities((prev) => ({
      ...prev,
      [ticketId]: next,
    }));
  };
  if (availableTickets.length === 0)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "rounded-sm border border-border bg-background p-6",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "py-6 text-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
            className: "mx-auto mb-3 h-10 w-10 text-muted-foreground/60",
            "aria-hidden": "true",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className: "font-display text-2xl font-bold text-foreground",
            children: "No Tickets Available",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-1.5 text-sm text-muted-foreground",
            children: "This event is currently sold out or ticket sales have not opened yet.",
          }),
        ],
      }),
    });
  const activeTicket =
    availableTickets.find((t) => t.id === selectedTicketId) ?? availableTickets[0];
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "rounded-sm border border-border bg-background p-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "border-b border-border pb-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className:
              "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
            children: "Tickets",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className: "mt-1 font-display text-2xl font-bold tracking-tight text-foreground",
            children: "Select Your Pass",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mt-5 space-y-3",
        role: "radiogroup",
        "aria-label": "Ticket tiers",
        children: availableTickets.map((ticket) => {
          const isSelected = activeTicket.id === ticket.id;
          const remaining = getAvailableTicketCount(ticket);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": isSelected,
              onClick: () => setSelectedTicketId(ticket.id),
              className: cn(
                "dc-interactive flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 text-left",
                isSelected
                  ? "border-foreground bg-secondary/50"
                  : "border-border bg-background hover:border-foreground/40",
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-start gap-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: cn(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isSelected
                          ? "border-foreground bg-foreground text-background"
                          : "border-input bg-background",
                      ),
                      children:
                        isSelected &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "h-1.5 w-1.5 rounded-full bg-background",
                        }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "text-sm font-semibold text-foreground",
                          children: ticket.name,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                          className: "mt-0.5 text-xs text-muted-foreground",
                          children: [
                            remaining,
                            " remaining",
                            ticket.max_per_customer > 0 &&
                              ` · Max ${ticket.max_per_customer} per order`,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "shrink-0 text-sm font-semibold text-foreground",
                  children:
                    ticket.price_ngn === 0 ? "Free" : `₦${ticket.price_ngn.toLocaleString()}`,
                }),
              ],
            },
            ticket.id,
          );
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-5 flex items-center justify-between border-t border-border pt-5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            className: "text-sm font-medium text-foreground",
            children: "Quantity",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "inline-flex items-center rounded-sm border border-border bg-background",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onClick: () => handleQuantityChange(activeTicket.id, -1),
                disabled: activeQuantity <= 1 || isSubmitting,
                "aria-label": "Decrease ticket quantity",
                className:
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
                  className: "h-3.5 w-3.5",
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "min-w-10 text-center text-sm font-semibold text-foreground",
                children: activeQuantity,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "button",
                onClick: () => handleQuantityChange(activeTicket.id, 1),
                disabled: activeQuantity >= maxForActive || isSubmitting,
                "aria-label": "Increase ticket quantity",
                className:
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                  className: "h-3.5 w-3.5",
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-5 space-y-2 border-t border-border pt-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-between text-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className: "text-muted-foreground",
                children: [activeTicket.name, " × ", activeQuantity],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "font-semibold text-foreground",
                children: subtotal === 0 ? "Free" : `₦${subtotal.toLocaleString()}`,
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-xs text-muted-foreground",
            children: "Upfront pricing. Instant QR ticket delivery after confirmation.",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
        type: "button",
        className: "mt-5 h-12 w-full rounded-sm text-sm font-semibold",
        size: "lg",
        onClick: handleCheckout,
        disabled: isSubmitting,
        children: isSubmitting
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                  className: "mr-2 h-4 w-4 animate-spin",
                  "aria-hidden": "true",
                }),
                "Reserving tickets...",
              ],
            })
          : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                  className: "mr-2 h-4 w-4",
                  "aria-hidden": "true",
                }),
                subtotal === 0
                  ? "Claim Free Ticket"
                  : `Get Tickets · ₦${subtotal.toLocaleString()}`,
              ],
            }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
            className: "h-4 w-4 shrink-0",
            "aria-hidden": "true",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            children: "Verified entry powered by DETTYCONNECT",
          }),
        ],
      }),
    ],
  });
}
function EventDetailPage() {
  const { slug } = useParams({
    from: "/events/$slug",
    strict: true,
  });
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
      if (navigator.share)
        await navigator.share({
          title: event.name,
          text: `${event.name} at ${event.venue}, ${event.city}`,
          url: window.location.href,
        });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Event link copied to clipboard");
      }
    } catch (err) {
      if (err.name !== "AbortError") toast.error("Unable to share link");
    }
  };
  if (isLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "py-10 md:py-14",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "dc-container space-y-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "h-4 w-28 animate-pulse rounded-xs bg-secondary",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "lg:col-span-7 space-y-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "aspect-[16/10] w-full animate-pulse rounded-sm bg-secondary",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "h-10 w-3/4 animate-pulse rounded-xs bg-secondary",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "h-5 w-1/2 animate-pulse rounded-xs bg-secondary",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "h-32 w-full animate-pulse rounded-xs bg-secondary",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "lg:col-span-5",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "h-96 w-full animate-pulse rounded-sm bg-secondary",
                }),
              }),
            ],
          }),
        ],
      }),
    });
  if (error || !event)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "py-20",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "dc-container max-w-lg text-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
            className: "mx-auto mb-4 h-12 w-12 text-muted-foreground/60",
            "aria-hidden": "true",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "font-display text-3xl font-bold text-foreground",
            children: "Event Not Found",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-2 text-sm text-muted-foreground",
            children: "The event you're looking for doesn't exist or has been removed.",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/discover",
            className: "mt-6 inline-block",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
              variant: "outline",
              className: "gap-2",
              children: [
                "Browse Events",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                  className: "h-4 w-4",
                  "aria-hidden": "true",
                }),
              ],
            }),
          }),
        ],
      }),
    });
  const now = /* @__PURE__ */ new Date();
  const startsAt = new Date(event.starts_at);
  const endsAt = event.ends_at ? new Date(event.ends_at) : null;
  const statusLabel =
    startsAt > now
      ? "Upcoming"
      : startsAt <= now && (!endsAt || endsAt > now)
        ? "Live Now"
        : "Ended";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "dc-container dc-animate-in",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/discover",
            className:
              "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                className: "h-3.5 w-3.5",
                "aria-hidden": "true",
              }),
              "Back to Discover",
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "lg:col-span-7 space-y-8",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary",
                    children: event.banner_url
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                          src: event.banner_url,
                          alt: event.name,
                          className: "h-full w-full object-cover",
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className:
                            "flex h-full w-full flex-col justify-between bg-foreground p-8 text-background",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                              className:
                                "text-xs font-semibold uppercase tracking-[0.16em] text-background/60",
                              children: [event.category, " · ", event.city],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "font-display text-4xl sm:text-5xl font-bold leading-none",
                              children: event.name,
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              className: "text-sm text-background/70",
                              children: event.venue,
                            }),
                          ],
                        }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex flex-wrap items-center justify-between gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "inline-flex items-center rounded-xs bg-foreground px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-background",
                                children: statusLabel,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "inline-flex items-center rounded-xs border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground",
                                children: event.category,
                              }),
                              event.is_featured &&
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className:
                                    "inline-flex items-center rounded-xs border border-border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground",
                                  children: "Featured",
                                }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                            type: "button",
                            variant: "outline",
                            size: "sm",
                            onClick: handleShare,
                            className: "gap-1.5",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
                                className: "h-3.5 w-3.5",
                                "aria-hidden": "true",
                              }),
                              "Share",
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                        className:
                          "mt-4 font-display text-4xl sm:text-5xl font-extrabold leading-[0.98] tracking-tight text-foreground",
                        children: event.name,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                            className: "mt-0.5 h-4 w-4 shrink-0 text-foreground",
                            "aria-hidden": "true",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground",
                                children: "Date & Time",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "mt-1 text-sm font-medium text-foreground",
                                children: format(startsAt, "EEEE, MMMM d, yyyy"),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                className:
                                  "mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
                                    className: "h-3.5 w-3.5",
                                    "aria-hidden": "true",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                    children: [
                                      format(startsAt, "h:mm a"),
                                      endsAt ? ` – ${format(endsAt, "h:mm a")}` : "",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
                            className: "mt-0.5 h-4 w-4 shrink-0 text-foreground",
                            "aria-hidden": "true",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground",
                                children: "Venue",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "mt-1 text-sm font-medium text-foreground",
                                children: event.venue,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "mt-0.5 text-sm text-muted-foreground",
                                children: event.address
                                  ? `${event.address}, ${event.city}`
                                  : event.city,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        className: "font-display text-2xl font-bold tracking-tight text-foreground",
                        children: "About this event",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "mt-3 max-w-prose whitespace-pre-line text-base leading-relaxed text-muted-foreground",
                        children: event.description,
                      }),
                    ],
                  }),
                  event.organizers &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className:
                            "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className:
                                    "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                                  children: "Presented By",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                  className:
                                    "mt-1 flex items-center gap-2 text-base font-semibold text-foreground",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                      children: event.organizers.business_name,
                                    }),
                                    event.organizers.verification_status === "verified" &&
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
                                        className: "h-4 w-4 text-foreground",
                                        "aria-label": "Verified organizer",
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                              href: `mailto:${event.organizers.contact_email}`,
                              className:
                                "text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground",
                              children: "Contact organizer",
                            }),
                          ],
                        }),
                      ],
                    }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "lg:col-span-5",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "lg:sticky lg:top-24",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TicketSelector, {
                    event,
                    ticketTypes: event.ticket_types,
                  }),
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" }),
    ],
  });
}
//#endregion
export { EventDetailPage as component };
