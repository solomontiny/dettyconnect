import { r as __toESM } from "../_runtime.mjs";
import { S as useSearch, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import {
  G as ArrowLeft,
  I as CircleAlert,
  W as ArrowRight,
  h as RefreshCw,
  l as SlidersHorizontal,
  o as Ticket,
  p as Search,
  t as X,
} from "../_libs/lucide-react.mjs";
import { t as DEMO_CATEGORIES } from "./events-Ga2k0Jn8.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import {
  a as SelectValue,
  i as SelectTrigger,
  n as SelectContent,
  r as SelectItem,
  t as Select,
} from "./select-sflMJV_N.mjs";
import {
  a as SheetTrigger,
  i as SheetTitle,
  n as SheetContent,
  r as SheetHeader,
  t as Sheet,
} from "./sheet-DZrgBGPv.mjs";
import { i as getEvents, n as getCategories, r as getCities } from "./discover-DNpKMBv2.mjs";
import { n as EventCardSkeleton, t as EventCard } from "./event-card-BHT1zwSv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-CzEjg22x.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALL_SELECT_VALUE = "__all__";
function DiscoverFiltersPanel({
  categories,
  cities,
  search,
  onUpdateFilter,
  onClearFilters,
  hasActiveFilters,
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-6",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex items-center justify-between border-b border-border pb-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className:
              "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground",
            children: "Refine Results",
          }),
          hasActiveFilters &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: onClearFilters,
              className:
                "inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true",
                }),
                "Clear all",
              ],
            }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "space-y-5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                htmlFor: "filter-category",
                className: "block text-xs font-medium text-foreground mb-2",
                children: "Category",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                value: search.category || ALL_SELECT_VALUE,
                onValueChange: (v) =>
                  onUpdateFilter("category", v === ALL_SELECT_VALUE ? void 0 : v),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                    id: "filter-category",
                    className: "h-10 bg-background",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                      placeholder: "All categories",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                        value: ALL_SELECT_VALUE,
                        children: "All categories",
                      }),
                      categories.map((cat) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          SelectItem,
                          {
                            value: cat,
                            children: cat,
                          },
                          cat,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                htmlFor: "filter-city",
                className: "block text-xs font-medium text-foreground mb-2",
                children: "City",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                value: search.city || ALL_SELECT_VALUE,
                onValueChange: (v) => onUpdateFilter("city", v === ALL_SELECT_VALUE ? void 0 : v),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                    id: "filter-city",
                    className: "h-10 bg-background",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                      placeholder: "All cities",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                        value: ALL_SELECT_VALUE,
                        children: "All cities",
                      }),
                      cities.map((city) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          SelectItem,
                          {
                            value: city,
                            children: city,
                          },
                          city,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    htmlFor: "date_from",
                    className: "block text-xs font-medium text-foreground mb-2",
                    children: "From Date",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                    id: "date_from",
                    type: "date",
                    value: search.date_from ?? "",
                    onChange: (e) => onUpdateFilter("date_from", e.target.value || void 0),
                    className: "h-10 text-sm bg-background",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    htmlFor: "date_to",
                    className: "block text-xs font-medium text-foreground mb-2",
                    children: "To Date",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                    id: "date_to",
                    type: "date",
                    value: search.date_to ?? "",
                    onChange: (e) => onUpdateFilter("date_to", e.target.value || void 0),
                    className: "h-10 text-sm bg-background",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
            className: "flex items-center gap-2.5 pt-1 cursor-pointer select-none",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                type: "checkbox",
                checked: search.featured === "true",
                onChange: (e) => onUpdateFilter("featured", e.target.checked ? "true" : void 0),
                className: "h-4 w-4 rounded-xs border-input accent-foreground cursor-pointer",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "text-sm font-medium text-foreground",
                children: "Featured events only",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function DiscoverResults({
  events,
  totalCount,
  page,
  totalPages,
  isLoading,
  isError,
  onRetry,
  onClearFilters,
  onPageChange,
}) {
  if (isLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3",
      children: Array.from({ length: 6 }).map((_, i) =>
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardSkeleton, {}, i),
      ),
    });
  if (isError)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "rounded-sm border border-border bg-secondary/35 px-6 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
          className: "mx-auto mb-4 h-10 w-10 text-muted-foreground",
          "aria-hidden": "true",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
          className: "font-display text-2xl font-bold text-foreground",
          children: "Unable to load events right now",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
          children:
            "We ran into a problem fetching live listings from the database. Please try again.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
          variant: "outline",
          onClick: onRetry,
          className: "mt-6 gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
              className: "h-4 w-4",
              "aria-hidden": "true",
            }),
            "Try again",
          ],
        }),
      ],
    });
  if (events.length === 0)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "rounded-sm border border-border bg-secondary/35 px-6 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
          className: "mx-auto mb-4 h-10 w-10 text-muted-foreground/60",
          "aria-hidden": "true",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
          className: "font-display text-2xl font-bold text-foreground",
          children: "No events found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mx-auto mt-2 max-w-sm text-sm text-muted-foreground",
          children:
            "Try clearing a filter or searching for another venue, artist, or category in Lagos.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
          variant: "outline",
          onClick: onClearFilters,
          className: "mt-6 gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
              className: "h-4 w-4",
              "aria-hidden": "true",
            }),
            "Clear all filters",
          ],
        }),
      ],
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "mb-5 flex items-center justify-between text-xs font-medium text-muted-foreground",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
          children: [
            "Showing ",
            events.length,
            " of ",
            totalCount,
            " event",
            totalCount === 1 ? "" : "s",
          ],
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3",
        children: events.map((event) =>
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
      totalPages > 1 &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-12 flex items-center justify-center gap-3 border-t border-border pt-8",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
              variant: "outline",
              size: "sm",
              disabled: page <= 1,
              onClick: () => onPageChange(page - 1),
              className: "gap-1.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true",
                }),
                "Previous",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
              className: "px-3 text-xs font-medium text-muted-foreground",
              children: ["Page ", page, " of ", totalPages],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
              variant: "outline",
              size: "sm",
              disabled: page >= totalPages,
              onClick: () => onPageChange(page + 1),
              className: "gap-1.5",
              children: [
                "Next",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function DiscoverPage() {
  const search = useSearch({
    from: "/discover",
    strict: false,
  });
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = (0, import_react.useState)(search.q ?? "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    setSearchInput(search.q ?? "");
  }, [search.q]);
  const updateSearch = (key, value) => {
    const nextSearch = { ...search };
    if (value) nextSearch[key] = value;
    else delete nextSearch[key];
    if (key !== "page") delete nextSearch["page"];
    navigate({
      to: "/discover",
      search: nextSearch,
    });
  };
  (0, import_react.useEffect)(() => {
    const trimmed = searchInput.trim();
    if (trimmed === (search.q ?? "")) return;
    const timer = window.setTimeout(() => {
      updateSearch("q", trimmed || void 0);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [searchInput]);
  const clearAllFilters = () => {
    setSearchInput("");
    navigate({
      to: "/discover",
      search: {},
    });
  };
  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
    retry: 1,
  });
  const { data: citiesData } = useQuery({
    queryKey: ["cities"],
    queryFn: () => getCities(),
    retry: 1,
  });
  const {
    data: eventsData,
    isLoading: eventsLoading,
    isError: eventsError,
    refetch: refetchEvents,
  } = useQuery({
    queryKey: ["events", search],
    queryFn: () => getEvents({ data: search }),
    retry: 1,
  });
  const categories =
    categoriesData && categoriesData.length > 0 ? categoriesData : [...DEMO_CATEGORIES];
  const cities = citiesData && citiesData.length > 0 ? citiesData : ["Lagos"];
  const hasActiveFilters = Boolean(
    search.q ||
    search.category ||
    search.city ||
    search.date_from ||
    search.date_to ||
    search.featured === "true",
  );
  const displayedEvents = eventsData?.events ?? [];
  const displayedTotal = eventsData?.totalCount ?? 0;
  const currentPage = eventsData?.page ?? 1;
  const totalPages = eventsData?.totalPages ?? 1;
  const activeFilterChips = [
    ...(search.q
      ? [
          {
            key: "q",
            label: `"${search.q}"`,
          },
        ]
      : []),
    ...(search.category
      ? [
          {
            key: "category",
            label: search.category,
          },
        ]
      : []),
    ...(search.city
      ? [
          {
            key: "city",
            label: search.city,
          },
        ]
      : []),
    ...(search.featured === "true"
      ? [
          {
            key: "featured",
            label: "Featured",
          },
        ]
      : []),
    ...(search.date_from
      ? [
          {
            key: "date_from",
            label: `From ${search.date_from}`,
          },
        ]
      : []),
    ...(search.date_to
      ? [
          {
            key: "date_to",
            label: `To ${search.date_to}`,
          },
        ]
      : []),
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "py-10 md:py-14",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "dc-container",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "border-b border-border pb-8 dc-animate-in",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className:
                "text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
              children: "Lagos Event Calendar",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                    className:
                      "font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground",
                    children: "Discover Events",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-2 text-base text-muted-foreground",
                    children:
                      "Concerts, club nights, rooftop sundowners, and tech gatherings across Lagos.",
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-6 flex flex-col gap-3 sm:flex-row sm:items-center",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "relative flex-1 max-w-xl",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                      className:
                        "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                      "aria-hidden": "true",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                      id: "discover-search",
                      type: "search",
                      placeholder: "Search by event, artist, or venue...",
                      value: searchInput,
                      onChange: (e) => setSearchInput(e.target.value),
                      "aria-label": "Search events",
                      className: "h-11 bg-background pl-10 pr-9",
                    }),
                    searchInput &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          setSearchInput("");
                          updateSearch("q", void 0);
                        },
                        "aria-label": "Clear search",
                        className:
                          "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                          className: "h-4 w-4",
                        }),
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "lg:hidden",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
                    open: mobileFiltersOpen,
                    onOpenChange: setMobileFiltersOpen,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
                        asChild: true,
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                          variant: "outline",
                          className: "h-11 w-full sm:w-auto gap-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {
                              className: "h-4 w-4",
                              "aria-hidden": "true",
                            }),
                            "Filters",
                            activeFilterChips.length > 0 &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[11px] font-semibold text-background",
                                children: activeFilterChips.length,
                              }),
                          ],
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
                        side: "left",
                        className: "w-[88vw] max-w-sm overflow-y-auto p-6",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
                            className: "mb-6 text-left",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
                              className: "font-display text-2xl",
                              children: "Filters",
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverFiltersPanel, {
                            categories,
                            cities,
                            search,
                            onUpdateFilter: updateSearch,
                            onClearFilters: () => {
                              clearAllFilters();
                              setMobileFiltersOpen(false);
                            },
                            hasActiveFilters,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-5 flex items-center gap-2 overflow-x-auto pb-1",
              role: "group",
              "aria-label": "Quick category filter",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: () => updateSearch("category", void 0),
                  className: cn(
                    "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                    !search.category
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  ),
                  children: "All",
                }),
                categories.map((cat) => {
                  const active = search.category === cat;
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => updateSearch("category", active ? void 0 : cat),
                      className: cn(
                        "dc-interactive shrink-0 cursor-pointer rounded-sm border px-3.5 py-1.5 text-xs font-medium",
                        active
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                      ),
                      children: cat,
                    },
                    cat,
                  );
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-8 flex flex-col gap-10 lg:flex-row lg:gap-12",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
              className: "hidden lg:block lg:w-64 lg:shrink-0",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "sticky top-24 rounded-sm border border-border bg-background p-5",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverFiltersPanel, {
                  categories,
                  cities,
                  search,
                  onUpdateFilter: updateSearch,
                  onClearFilters: clearAllFilters,
                  hasActiveFilters,
                }),
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "min-w-0 flex-1",
              children: [
                activeFilterChips.length > 0 &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "mb-6 flex flex-wrap items-center gap-2",
                    children: activeFilterChips.map((chip) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            if (chip.key === "q") setSearchInput("");
                            updateSearch(chip.key, void 0);
                          },
                          className:
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground hover:border-foreground/40",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: chip.label,
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                              className: "h-3 w-3 text-muted-foreground",
                              "aria-hidden": "true",
                            }),
                          ],
                        },
                        chip.key,
                      ),
                    ),
                  }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscoverResults, {
                  events: displayedEvents,
                  totalCount: displayedTotal,
                  page: currentPage,
                  totalPages,
                  isLoading: eventsLoading,
                  isError: eventsError,
                  onRetry: () => void refetchEvents(),
                  onClearFilters: clearAllFilters,
                  onPageChange: (nextPage) => updateSearch("page", String(nextPage)),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
//#endregion
export { DiscoverPage as component };
