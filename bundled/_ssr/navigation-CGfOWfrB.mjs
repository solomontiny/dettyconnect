import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  b as Link,
  g as Outlet,
  p as useLocation,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import {
  C as LogIn,
  E as LayoutDashboard,
  S as LogOut,
  U as ArrowUpRight,
  n as Users,
  o as Ticket,
  p as Search,
  r as User,
  y as Menu,
} from "../_libs/lucide-react.mjs";
import {
  a as SheetTrigger,
  i as SheetTitle,
  n as SheetContent,
  r as SheetHeader,
  t as Sheet,
} from "./sheet-DZrgBGPv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/navigation-CGfOWfrB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BrandLogo({ className }) {
  const [logoFailed, setLogoFailed] = (0, import_react.useState)(false);
  if (logoFailed)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className: cn("inline-flex items-center gap-2.5", className),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
          src: "/favicon.png",
          alt: "",
          "aria-hidden": "true",
          className: "h-7 w-7 object-contain",
          width: 28,
          height: 28,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
          className: "font-display text-xl font-extrabold tracking-tight text-foreground",
          children: "DETTYCONNECT",
        }),
      ],
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
    src: "/DETTYCONNECT-logo-transparent.png",
    alt: "DETTYCONNECT",
    className: cn("h-8 w-auto md:h-9 object-contain", className),
    width: 200,
    height: 100,
    onError: () => setLogoFailed(true),
  });
}
function Navigation() {
  const [user, setUser] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
  const location = useLocation();
  (0, import_react.useEffect)(() => {
    checkAuth();
  }, []);
  (0, import_react.useEffect)(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);
  async function checkAuth() {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", session.user.id)
          .single();
        const { data: roles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id);
        const role = roles?.[0]?.role ?? null;
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          full_name: profile?.full_name ?? session.user.email ?? "User",
          role,
        });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
    } finally {
      setLoading(false);
    }
  }
  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
    setMobileMenuOpen(false);
  }
  const navLinks = [
    {
      href: "/",
      label: "Events",
    },
    {
      href: "/discover",
      label: "Discover",
    },
    {
      href: "/organizer/apply",
      label: "Host an Event",
    },
  ];
  const authLinks = user
    ? [
        {
          href: "/account",
          label: "My Tickets",
          icon: Ticket,
        },
        ...(user.role === "organizer" || user.role === "admin"
          ? [
              {
                href: "/organizer",
                label: "Organizer",
                icon: Users,
              },
            ]
          : []),
        ...(user.role === "admin"
          ? [
              {
                href: "/admin",
                label: "Admin",
                icon: LayoutDashboard,
              },
            ]
          : []),
        {
          label: "Sign out",
          icon: LogOut,
          onClick: signOut,
        },
      ]
    : [
        {
          href: "/login",
          label: "Sign in",
          icon: LogIn,
        },
        {
          href: "/signup",
          label: "Get Started",
          icon: User,
          variant: "default",
        },
      ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
    className: "sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
      className: "dc-container flex h-16 md:h-[72px] items-center justify-between gap-6",
      "aria-label": "Main navigation",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center gap-8 lg:gap-10",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
              to: "/",
              className:
                "flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-xs",
              "aria-label": "DETTYCONNECT Home",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {}),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "hidden md:flex md:items-center md:gap-7",
              children: navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  Link,
                  {
                    to: link.href,
                    className: cn(
                      "relative py-1 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    ),
                    children: [
                      link.label,
                      isActive &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-foreground",
                          "aria-hidden": "true",
                        }),
                    ],
                  },
                  link.href,
                );
              }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center gap-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/discover",
              className:
                "hidden lg:inline-flex items-center gap-2 border border-border bg-secondary/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:border-foreground/30 hover:text-foreground rounded-sm",
              "aria-label": "Search Lagos events",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  children: "Search events, venues...",
                }),
              ],
            }),
            loading
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "hidden sm:flex items-center gap-2.5",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "h-9 w-16 animate-pulse rounded-sm bg-secondary",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "h-9 w-24 animate-pulse rounded-sm bg-secondary",
                    }),
                  ],
                })
              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "hidden sm:flex sm:items-center sm:gap-2",
                  children: authLinks.map((item) => {
                    const Icon = item.icon;
                    if (!item.href)
                      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "button",
                        {
                          type: "button",
                          onClick: item.onClick,
                          className:
                            "dc-interactive inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm px-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                              className: "h-4 w-4",
                              "aria-hidden": true,
                            }),
                            item.label,
                          ],
                        },
                        item.label,
                      );
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Link,
                      {
                        to: item.href,
                        className: cn(
                          "dc-interactive inline-flex h-9 items-center gap-1.5 rounded-sm text-sm font-medium",
                          item.variant === "default"
                            ? "bg-foreground px-4 text-background hover:bg-foreground/90"
                            : "px-3 text-muted-foreground hover:bg-secondary hover:text-foreground",
                        ),
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                            className: "h-4 w-4",
                            "aria-hidden": true,
                          }),
                          item.label,
                        ],
                      },
                      item.label,
                    );
                  }),
                }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
              open: mobileMenuOpen,
              onOpenChange: setMobileMenuOpen,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
                  asChild: true,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    className:
                      "md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary cursor-pointer",
                    "aria-label": mobileMenuOpen ? "Close menu" : "Open menu",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
                      className: "h-5 w-5",
                      "aria-hidden": "true",
                    }),
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
                  side: "right",
                  className:
                    "w-[88vw] max-w-sm border-l border-border bg-background p-6 flex flex-col",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
                      className: "border-b border-border pb-4 text-left",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
                        className: "flex items-center",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
                          className: "h-7",
                        }),
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "flex flex-1 flex-col justify-between py-6",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "space-y-1.5",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className:
                                "px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                              children: "Browse",
                            }),
                            navLinks.map((link) => {
                              const isActive = location.pathname === link.href;
                              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                Link,
                                {
                                  to: link.href,
                                  onClick: () => setMobileMenuOpen(false),
                                  className: cn(
                                    "flex items-center justify-between rounded-sm px-3 py-3 text-base font-medium transition-colors",
                                    isActive
                                      ? "bg-foreground text-background"
                                      : "text-foreground hover:bg-secondary",
                                  ),
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                      children: link.label,
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
                                      className: "h-4 w-4 opacity-60",
                                      "aria-hidden": "true",
                                    }),
                                  ],
                                },
                                link.href,
                              );
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                              to: "/discover",
                              onClick: () => setMobileMenuOpen(false),
                              className:
                                "flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                                  className: "h-4 w-4",
                                  "aria-hidden": "true",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  children: "Search events",
                                }),
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "border-t border-border pt-6 space-y-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className:
                                "px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
                              children: "Account",
                            }),
                            authLinks.map((item) => {
                              const Icon = item.icon;
                              if (!item.href)
                                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: item.onClick,
                                    className:
                                      "flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-3 text-left text-base font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                                        className: "h-4 w-4",
                                        "aria-hidden": true,
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                        children: item.label,
                                      }),
                                    ],
                                  },
                                  item.label,
                                );
                              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                Link,
                                {
                                  to: item.href,
                                  onClick: () => setMobileMenuOpen(false),
                                  className: cn(
                                    "flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium transition-colors",
                                    item.variant === "default"
                                      ? "bg-foreground text-background hover:bg-foreground/90"
                                      : "text-foreground hover:bg-secondary",
                                  ),
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                                      className: "h-4 w-4",
                                      "aria-hidden": true,
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                      children: item.label,
                                    }),
                                  ],
                                },
                                item.label,
                              );
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function RootLayout() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex min-h-screen flex-col bg-background text-foreground",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
        className: "flex-1",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
        className: "border-t border-border bg-secondary/45 py-16 md:py-20",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "dc-container",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "lg:col-span-4",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                      to: "/",
                      className: "inline-flex items-center mb-5",
                      "aria-label": "DETTYCONNECT Home",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
                        className: "h-9",
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-sm leading-relaxed text-muted-foreground max-w-xs",
                      children:
                        "Lagos' curated event discovery and ticketing platform. From Afrobeats concerts to rooftop sundowners and founder mixers.",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                  "aria-label": "Quick links",
                  className: "lg:col-span-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      className:
                        "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
                      children: "Explore",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                      className: "space-y-3",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/discover",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "All Events",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/discover",
                            search: { featured: "true" },
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Featured Events",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/discover",
                            search: { city: "Lagos" },
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Lagos Moves",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/discover",
                            search: { category: "Music" },
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Concerts & Music",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                  "aria-label": "Organizer links",
                  className: "lg:col-span-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      className:
                        "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
                      children: "For Organizers",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                      className: "space-y-3",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/organizer/apply",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Host an Event",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/organizer",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Organizer Dashboard",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/organizer/checkin",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Check-in App",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                  "aria-label": "Support links",
                  className: "lg:col-span-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      className:
                        "font-sans text-xs font-semibold uppercase tracking-[0.14em] text-foreground mb-4",
                      children: "Account",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                      className: "space-y-3",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/login",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Sign In",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/signup",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Create Account",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                            to: "/account",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "My Tickets",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                            href: "mailto:support@dettyconnect.com",
                            className:
                              "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: "Support",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "text-xs text-muted-foreground",
                  children: [
                    "© ",
                    /* @__PURE__ */ new Date().getFullYear(),
                    " DETTYCONNECT. Lagos, What's the Move?",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-6",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                      href: "https://twitter.com/DettyConnect",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-muted-foreground hover:text-foreground transition-colors",
                      "aria-label": "Twitter",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
                        className: "h-4 w-4",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                          d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                        }),
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                      href: "https://instagram.com/dettyconnect",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-muted-foreground hover:text-foreground transition-colors",
                      "aria-label": "Instagram",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
                        className: "h-4 w-4",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                          d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.126-1.28-.072-1.687-.072-4.947zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                        }),
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                      href: "https://linkedin.com/company/dettyconnect",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-muted-foreground hover:text-foreground transition-colors",
                      "aria-label": "LinkedIn",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
                        className: "h-4 w-4",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                          d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
//#endregion
export { RootLayout as n, BrandLogo as t };
