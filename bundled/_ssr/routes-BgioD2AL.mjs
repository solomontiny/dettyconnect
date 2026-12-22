import { r as __toESM } from "../_runtime.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import {
  H as Building2,
  I as CircleAlert,
  U as ArrowUpRight,
  V as Calendar,
  W as ArrowRight,
  b as MapPin,
  h as RefreshCw,
  n as Users,
  o as Ticket,
  p as Search,
} from "../_libs/lucide-react.mjs";
import {
  i as formatEventPrice,
  n as DEMO_VENUES,
  r as formatEventDateLine,
  t as DEMO_CATEGORIES,
} from "./events-Ga2k0Jn8.mjs";
import { n as EventCardSkeleton, t as EventCard } from "./event-card-BHT1zwSv.mjs";
import {
  i as getUpcomingEvents,
  n as getCategories,
  r as getFeaturedEvents,
} from "./routes-DaN3EZ1K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BgioD2AL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORY_TAGLINES = {
  Music: "Live Afrobeats, DJ sets & intimate gigs",
  Festival: "Multi-stage weekends & Detty December flagships",
  Technology: "Builder summits, demos & founder talks",
  "Food & Drink": "Rooftop sundowners, tastings & pop-ups",
  Business: "Executive mixers & industry roundtables",
  Networking: "Creative communities & city socials",
  Arts: "Galleries, theatre & cultural showcases",
  Sports: "Watch parties, tournaments & fitness runs",
};
function HeroSection({ spotlightEvent, isLoading }) {
  const [query, setQuery] = (0, import_react.useState)("");
  const navigate = useNavigate();
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate({
      to: "/discover",
      search: trimmed ? { q: trimmed } : {},
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "border-b border-border bg-background pt-8 pb-12 md:pt-12 md:pb-16",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "dc-container",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "lg:col-span-6 dc-animate-in",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
                children: "Lagos · Live Music, Culture & Experiences",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className:
                  "mt-4 font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[0.94] tracking-tight text-foreground",
                children: "Lagos, What's the Move?",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground",
                children:
                  "Discover curated concerts, rooftop sundowners, festivals, and tech gatherings across Lagos—with transparent Naira pricing and instant QR tickets.",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                onSubmit: handleSearch,
                className:
                  "mt-7 flex w-full max-w-lg items-center border border-input bg-background rounded-sm p-1 transition-colors focus-within:border-foreground",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                    className: "ml-3 h-4 w-4 shrink-0 text-muted-foreground",
                    "aria-hidden": "true",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                    type: "search",
                    value: query,
                    onChange: (e) => setQuery(e.target.value),
                    placeholder: "Search artists, events, or Victoria Island venues...",
                    "aria-label": "Search events",
                    className:
                      "h-10 w-full bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                    type: "submit",
                    className:
                      "dc-interactive h-10 shrink-0 cursor-pointer rounded-xs bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90",
                    children: "Search",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "mt-6 flex flex-wrap items-center gap-3",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/discover",
                    className:
                      "dc-interactive inline-flex h-11 items-center gap-2 rounded-sm bg-foreground px-6 text-sm font-medium text-background hover:bg-foreground/90",
                    children: [
                      "Explore All Events",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                        className: "h-4 w-4",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                    to: "/organizer/apply",
                    className:
                      "dc-interactive inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-background px-6 text-sm font-medium text-foreground hover:bg-secondary",
                    children: "Host an Event",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "lg:col-span-6 dc-animate-in",
            children: isLoading
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "aspect-[16/10] w-full animate-pulse rounded-sm bg-secondary",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "mt-4 space-y-2 border-b border-border pb-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "h-3.5 w-48 animate-pulse rounded-xs bg-secondary",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "h-8 w-3/4 animate-pulse rounded-xs bg-secondary",
                        }),
                      ],
                    }),
                  ],
                })
              : spotlightEvent
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/events/$slug",
                    params: { slug: spotlightEvent.slug },
                    className:
                      "group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-sm",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary",
                        children: [
                          spotlightEvent.banner_url
                            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                                src: spotlightEvent.banner_url,
                                alt: spotlightEvent.name,
                                className:
                                  "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
                              })
                            : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                className:
                                  "flex h-full w-full items-center justify-center bg-foreground p-8 text-background",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className: "font-display text-3xl",
                                  children: spotlightEvent.name,
                                }),
                              }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "absolute left-3.5 top-3.5 bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-xs",
                            children: "Featured Spotlight",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                className: "text-xs font-medium text-muted-foreground",
                                children: [
                                  formatEventDateLine(
                                    spotlightEvent.starts_at,
                                    spotlightEvent.ends_at,
                                  ),
                                  " ·",
                                  " ",
                                  spotlightEvent.venue,
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                                className:
                                  "mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:underline decoration-1 underline-offset-4",
                                children: spotlightEvent.name,
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                            className:
                              "inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground",
                            children: [
                              formatEventPrice(spotlightEvent.ticket_types),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
                                className:
                                  "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "block",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                            src: "/images/afrobeats-festival.png",
                            alt: "Live concert atmosphere in Lagos",
                            className: "h-full w-full object-cover",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "absolute left-3.5 top-3.5 bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-xs",
                            children: "Lagos Live Culture",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-xs font-medium text-muted-foreground",
                                children: "Victoria Island · Lekki · Ikoyi · Yaba",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                                className:
                                  "mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground",
                                children: "Your Night in Lagos Starts Here",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                            to: "/discover",
                            className:
                              "inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground hover:underline underline-offset-4",
                            children: [
                              "Browse calendar",
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
                                className: "h-4 w-4",
                                "aria-hidden": "true",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
          }),
        ],
      }),
    }),
  });
}
function LiveEventsUnavailable({ onRetry }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "mt-8 rounded-sm border border-border bg-secondary/35 px-6 py-12 text-center",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
        className: "mx-auto mb-3 h-9 w-9 text-muted-foreground",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
        className: "font-display text-2xl font-bold text-foreground",
        children: "Live events are temporarily unavailable",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
        children:
          "We couldn't reach the live event schedule right now. Please try refreshing in a moment.",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
        type: "button",
        variant: "outline",
        onClick: onRetry,
        className: "mt-5 gap-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
            className: "h-4 w-4",
            "aria-hidden": "true",
          }),
          "Retry",
        ],
      }),
    ],
  });
}
function NoUpcomingEventsState() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "mt-8 rounded-sm border border-border bg-secondary/35 px-6 py-12 text-center",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
        className: "mx-auto mb-3 h-9 w-9 text-muted-foreground/70",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
        className: "font-display text-2xl font-bold text-foreground",
        children: "No upcoming events published yet",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
        children:
          "New concerts, rooftop sessions, and conferences in Lagos are added as organizers publish their schedules.",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-5 flex flex-wrap justify-center gap-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/discover",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              variant: "outline",
              children: "Browse Discover",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/organizer/apply",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              children: "Host an Event",
            }),
          }),
        ],
      }),
    ],
  });
}
function CuratedEventsSection({ events, isLoading, isError, onRetry }) {
  const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("All");
  const availableCategories = [
    "All",
    ...Array.from(new Set(events.map((event) => event.category))),
  ];
  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "py-14 md:py-20",
    "aria-label": "Curated events in Lagos",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "dc-container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                  children: "Handpicked Lineup",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground",
                  children: "Curated in Lagos",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/discover",
              className:
                "inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4",
              children: [
                "View all events",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                  className: "h-4 w-4",
                  "aria-hidden": "true",
                }),
              ],
            }),
          ],
        }),
        events.length > 0 &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "mt-6 flex items-center gap-2 overflow-x-auto pb-2",
            role: "tablist",
            "aria-label": "Filter curated events by category",
            children: availableCategories.map((category) => {
              const active = selectedCategory === category;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": active,
                  onClick: () => setSelectedCategory(category),
                  className: cn(
                    "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  ),
                  children: category,
                },
                category,
              );
            }),
          }),
        isLoading
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
              children: Array.from({ length: 6 }).map((_, i) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardSkeleton, {}, i),
              ),
            })
          : isError
            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveEventsUnavailable, { onRetry })
            : filteredEvents.length === 0
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoUpcomingEventsState, {})
              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
                  children: filteredEvents.map((event) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      EventCard,
                      {
                        event,
                        className: "dc-fade-in",
                      },
                      event.id,
                    ),
                  ),
                }),
      ],
    }),
  });
}
function SoonestEventsSection({ events }) {
  if (events.length === 0) return null;
  const soonest = [...events]
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())
    .slice(0, 3);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "border-y border-border bg-secondary/45 py-14 md:py-20",
    "aria-label": "Coming up next",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "dc-container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "inline-block h-2 w-2 rounded-full bg-foreground",
                      "aria-hidden": "true",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                      children: "On the Calendar",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground",
                  children: "Happening Next",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/discover",
              search: { city: "Lagos" },
              className:
                "inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4",
              children: [
                "See full schedule",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                  className: "h-4 w-4",
                  "aria-hidden": "true",
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3",
          children: soonest.map((event) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCard, { event }, event.id),
          ),
        }),
      ],
    }),
  });
}
function CategoriesSection({ categories }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "py-14 md:py-20",
    "aria-label": "Browse by category",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "dc-container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                  children: "Explore by Scene",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground",
                  children: "Browse Categories",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "text-sm text-muted-foreground",
              children: "Filter the Lagos calendar by what you're in the mood for.",
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",
          children: categories.map((category) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              Link,
              {
                to: "/discover",
                search: { category },
                className:
                  "group dc-interactive flex flex-col justify-between rounded-sm border border-border bg-background p-5 hover:border-foreground hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                        className: "font-display text-2xl font-bold tracking-tight text-foreground",
                        children: category,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
                        className:
                          "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground",
                        "aria-hidden": "true",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-3 text-xs leading-relaxed text-muted-foreground",
                    children: CATEGORY_TAGLINES[category] ?? "Curated experiences across Lagos",
                  }),
                ],
              },
              category,
            ),
          ),
        }),
      ],
    }),
  });
}
function VenueCard({ venue }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
    to: "/discover",
    search: { q: venue.name },
    className:
      "group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-sm",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-secondary",
        children: venue.image
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
              src: venue.image,
              alt: venue.name,
              loading: "lazy",
              className:
                "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
            })
          : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "flex h-full w-full flex-col justify-between bg-foreground p-5 text-background",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
                  className: "h-5 w-5 text-background/60",
                  "aria-hidden": "true",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-display text-2xl font-bold tracking-tight",
                  children: venue.name,
                }),
              ],
            }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "pt-3.5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-start justify-between gap-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                className:
                  "font-display text-xl font-bold tracking-tight text-foreground group-hover:underline decoration-1 underline-offset-4",
                children: venue.name,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "shrink-0 text-xs font-medium text-muted-foreground",
                children: venue.city,
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
            className: "mt-1 flex items-center gap-1.5 text-sm text-muted-foreground truncate",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
                className: "h-3.5 w-3.5 shrink-0",
                "aria-hidden": "true",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "truncate",
                children: venue.address,
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
            className: "mt-2 flex items-center gap-1.5 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
                className: "h-3.5 w-3.5 shrink-0",
                "aria-hidden": "true",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                children: ["Up to ", venue.capacity.toLocaleString(), " capacity"],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function PopularVenuesSection() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "border-t border-border bg-secondary/35 py-14 md:py-20",
    "aria-label": "Popular Lagos venues",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "dc-container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                  children: "Iconic Spaces",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground",
                  children: "Popular Lagos Venues",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/discover",
              className:
                "inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4",
              children: [
                "Explore all venues",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                  className: "h-4 w-4",
                  "aria-hidden": "true",
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
          children: DEMO_VENUES.map((venue) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VenueCard, { venue }, venue.id),
          ),
        }),
      ],
    }),
  });
}
function OrganizerCTASection() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "py-14 md:py-20",
    "aria-label": "Host your event",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "dc-container",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "flex flex-col justify-between gap-8 rounded-sm bg-foreground px-6 py-12 text-background sm:px-10 md:flex-row md:items-center md:px-14 md:py-16",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "max-w-xl",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "text-[11px] font-semibold uppercase tracking-[0.16em] text-background/65",
                children: "For Organizers & Promoters",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                className:
                  "mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[0.98] tracking-tight text-background",
                children: "Ready to Host Your Own Event in Lagos?",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "mt-4 text-sm sm:text-base leading-relaxed text-background/75",
                children:
                  "Sell tickets in Naira, track inventory in real time, and run fast QR door check-in with DETTYCONNECT.",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex shrink-0 flex-wrap items-center gap-3",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/organizer/apply",
              className:
                "dc-interactive inline-flex h-11 items-center gap-2 rounded-sm bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                  className: "h-4 w-4",
                  "aria-hidden": "true",
                }),
                "Become an Organizer",
              ],
            }),
          }),
        ],
      }),
    }),
  });
}
function Index() {
  const {
    data: upcomingData,
    isLoading: upcomingLoading,
    isError: upcomingError,
    refetch: refetchUpcoming,
  } = useQuery({
    queryKey: ["homepage-upcoming-events"],
    queryFn: () => getUpcomingEvents(),
    retry: 1,
  });
  const { data: featuredData } = useQuery({
    queryKey: ["homepage-featured-events"],
    queryFn: () => getFeaturedEvents(),
    retry: 1,
  });
  const { data: liveCategories } = useQuery({
    queryKey: ["homepage-categories"],
    queryFn: () => getCategories(),
    retry: 1,
  });
  const events = upcomingData ?? [];
  const spotlightEvent =
    featuredData?.[0] ?? events.find((event) => event.is_featured) ?? events[0];
  const categories =
    liveCategories && liveCategories.length > 0 ? liveCategories : [...DEMO_CATEGORIES];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex flex-col",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {
        spotlightEvent,
        isLoading: upcomingLoading,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CuratedEventsSection, {
        events,
        isLoading: upcomingLoading,
        isError: upcomingError,
        onRetry: () => void refetchUpcoming(),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoonestEventsSection, { events }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoriesSection, { categories }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopularVenuesSection, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganizerCTASection, {}),
    ],
  });
}
//#endregion
export { Index as component };
