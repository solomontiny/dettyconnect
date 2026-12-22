import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { n as CardContent, t as Card } from "./card-CXm78Qug.mjs";
import { t as Badge } from "./badge-CeG5dF9z.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import {
  V as Calendar,
  W as ArrowRight,
  b as MapPin,
  o as Ticket,
  s as TicketCheck,
} from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import {
  i as getUserTickets,
  n as getUserOrders,
  r as getUserProfile,
} from "./account-wvxA0wvN.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-Bo5C5yXL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-C9rGTOmz.js
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
  const { data: tickets, isLoading: ticketsLoading } = useQuery({
    queryKey: ["user-tickets"],
    queryFn: () => getUserTickets(),
  });
  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["user-orders"],
    queryFn: () => getUserOrders(),
  });
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: () => getUserProfile(),
  });
  if (profileLoading || ticketsLoading || ordersLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "container mx-auto px-4 py-8",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "animate-pulse space-y-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "h-8 bg-muted rounded w-1/4",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: [...Array(3)].map((_, i) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                Card,
                {
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                    className: "pt-6",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "h-4 bg-muted rounded w-1/2 mb-4",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "h-32 bg-muted rounded",
                      }),
                    ],
                  }),
                },
                i,
              ),
            ),
          }),
        ],
      }),
    });
  const profile = profileData?.profile;
  const roles = profileData?.roles ?? [];
  const email = profileData?.email;
  const upcomingTickets =
    tickets?.filter((t) => new Date(t.events.starts_at) > /* @__PURE__ */ new Date()) ?? [];
  const pastTickets =
    tickets?.filter((t) => new Date(t.events.starts_at) <= /* @__PURE__ */ new Date()) ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "font-display text-3xl font-bold",
            children: "My Account",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-muted-foreground mt-1",
            children: "Manage your tickets, orders, and profile",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid grid-cols-1 lg:grid-cols-4 gap-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
            className: "lg:col-span-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                  className: "pt-6",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "text-center space-y-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
                          className: "h-10 w-10 text-primary",
                          fill: "currentColor",
                          viewBox: "0 0 24 24",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
                          }),
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "font-semibold text-lg",
                            children: profile?.full_name || "User",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-sm text-muted-foreground",
                            children: email || "No email",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex flex-wrap justify-center gap-1",
                        children: [
                          roles.map((role) =>
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              Badge,
                              {
                                variant: "secondary",
                                className: "capitalize",
                                children: role,
                              },
                              role,
                            ),
                          ),
                          roles.length === 0 &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                              variant: "secondary",
                              children: "customer",
                            }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                        variant: "outline",
                        className: "w-full",
                        onClick: () => (window.location.href = "/account/settings"),
                        children: "Edit Profile",
                      }),
                    ],
                  }),
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                className: "mt-6 space-y-1",
                "aria-label": "Account navigation",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/account",
                    className:
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors bg-primary text-primary-foreground",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "h-4 w-4" }),
                      "My Tickets",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/tickets/$ticketId",
                    params: { ticketId: "00000000-0000-0000-0000-000000000000" },
                    className:
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TicketCheck, {
                        className: "h-4 w-4",
                      }),
                      "Order History",
                    ],
                  }),
                  roles.includes("organizer") &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                      to: "/organizer",
                      className:
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                          className: "h-4 w-4",
                        }),
                        "Organizer Dashboard",
                      ],
                    }),
                  roles.includes("admin") &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                      to: "/admin",
                      className:
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
                          className: "h-4 w-4",
                          fill: "none",
                          stroke: "currentColor",
                          viewBox: "0 0 24 24",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 2,
                            d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                          }),
                        }),
                        "Admin Dashboard",
                      ],
                    }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
            className: "lg:col-span-3",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
              defaultValue: "tickets",
              className: "w-full",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
                  className: "grid w-full grid-cols-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
                      value: "tickets",
                      children: ["My Tickets (", upcomingTickets.length + pastTickets.length, ")"],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
                      value: "orders",
                      children: ["Order History (", orders?.length ?? 0, ")"],
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
                  value: "tickets",
                  className: "mt-6",
                  children: [
                    upcomingTickets.length > 0 &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "mb-8",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "text-lg font-semibold mb-4",
                            children: "Upcoming Events",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: upcomingTickets.map((ticket) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                TicketCard,
                                { ticket },
                                ticket.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    pastTickets.length > 0 &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "text-lg font-semibold mb-4",
                            children: "Past Events",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: pastTickets.map((ticket) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                TicketCard,
                                { ticket },
                                ticket.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    tickets?.length === 0 &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "text-center py-16",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                            className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                            className: "text-xl font-semibold mb-2",
                            children: "No tickets yet",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-muted-foreground mb-6",
                            children: "Start exploring events to get your first ticket!",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/discover",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                              className: "gap-2",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                                  className: "h-4 w-4",
                                }),
                                "Browse Events",
                              ],
                            }),
                          }),
                        ],
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
                  value: "orders",
                  className: "mt-6",
                  children:
                    orders && orders.length > 0
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "space-y-4",
                          children: orders.map((order) =>
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              OrderCard,
                              { order },
                              order.id,
                            ),
                          ),
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "text-center py-16",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TicketCheck, {
                              className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                              className: "text-xl font-semibold mb-2",
                              children: "No orders yet",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-muted-foreground mb-6",
                              children: "Your purchase history will appear here.",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                              to: "/discover",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                className: "gap-2",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                                    className: "h-4 w-4",
                                  }),
                                  "Browse Events",
                                ],
                              }),
                            }),
                          ],
                        }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function getStatusBadge(status) {
  return (
    {
      valid: {
        variant: "default",
        label: "Valid",
      },
      used: {
        variant: "secondary",
        label: "Used",
      },
      cancelled: {
        variant: "destructive",
        label: "Cancelled",
      },
      pending_payment: {
        variant: "outline",
        label: "Pending Payment",
      },
    }[status] ?? {
      variant: "outline",
      label: status,
    }
  );
}
function TicketCard({ ticket }) {
  const event = ticket.events;
  const ticketType = ticket.ticket_types;
  new Date(event.starts_at);
  const statusConfig = getStatusBadge(ticket.status);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
    to: "/tickets/$ticketId",
    params: { ticketId: ticket.id },
    className: "block",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
      className: "overflow-hidden transition-all hover:shadow-lg",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "relative h-40 bg-muted overflow-hidden",
          children: [
            event.banner_url
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: event.banner_url,
                  alt: event.name,
                  className: "w-full h-full object-cover",
                })
              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                    className: "h-10 w-10 text-muted-foreground",
                  }),
                }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "absolute top-2 left-2",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                className: "bg-primary/90 text-primary-foreground",
                children: event.category,
              }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
          className: "p-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-start justify-between mb-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "font-semibold line-clamp-1",
                      children: event.name,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-sm text-muted-foreground",
                      children: ticketType.name,
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                  variant: statusConfig.variant,
                  children: statusConfig.label,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2 text-sm text-muted-foreground mb-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  children: format(new Date(event.starts_at), "EEE, MMM d, yyyy h:mm a"),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2 text-sm text-muted-foreground",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "truncate",
                  children: [event.venue, ", ", event.city],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-3 pt-3 border-t flex items-center justify-between",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-medium text-primary",
                  children:
                    ticketType.price_ngn === 0
                      ? "Free"
                      : `₦${ticketType.price_ngn.toLocaleString()}`,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-mono text-sm",
                  children: ticket.ticket_number,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function OrderCard({ order }) {
  const event = order.events;
  const config = {
    paid: {
      variant: "default",
      label: "Paid",
    },
    pending: {
      variant: "outline",
      label: "Pending",
    },
    failed: {
      variant: "destructive",
      label: "Failed",
    },
    expired: {
      variant: "secondary",
      label: "Expired",
    },
    refunded: {
      variant: "secondary",
      label: "Refunded",
    },
  }[order.payment_status] ?? {
    variant: "outline",
    label: order.payment_status,
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
      className: "pt-6",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col md:flex-row md:items-center justify-between gap-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "w-16 h-16 bg-muted rounded-lg flex items-center justify-center",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                    className: "h-8 w-8 text-muted-foreground",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "font-semibold",
                      children: event.name,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                      className: "text-sm text-muted-foreground",
                      children: [
                        format(new Date(event.starts_at), "EEE, MMM d, yyyy"),
                        " • ",
                        event.venue,
                        ",",
                        " ",
                        event.city,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex flex-col md:items-end gap-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                  variant: config.variant,
                  children: config.label,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "font-semibold text-lg text-primary",
                  children: ["₦", order.amount_ngn.toLocaleString()],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: order.transaction_reference,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-muted-foreground",
                  children: format(new Date(order.created_at), "MMM d, yyyy"),
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-4 pt-4 border-t",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "text-sm text-muted-foreground mb-2",
              children: "Tickets in this order:",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "flex flex-wrap gap-2",
              children: order.order_items.map((item, i) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  Badge,
                  {
                    variant: "secondary",
                    children: [item.ticket_types.name, " × ", item.quantity],
                  },
                  i,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
//#endregion
export { AccountPage as component };
