import { r as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-CXm78Qug.mjs";
import { t as Badge } from "./badge-CeG5dF9z.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { j as DollarSign, n as Users, o as Ticket, u as Shield } from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-Bo5C5yXL.mjs";
import {
  a as getAdminUsers,
  i as getAdminStats,
  n as getAdminEvents,
  o as updateEventStatus,
  r as getAdminOrders,
  s as updateUserRole,
} from "./admin-BkuCEV3j.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import {
  a as SelectValue,
  i as SelectTrigger,
  n as SelectContent,
  r as SelectItem,
  t as Select,
} from "./select-sflMJV_N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Cchw4ncj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Table = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "relative w-full overflow-auto",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
      ref,
      className: cn("w-full caption-bottom text-sm", className),
      ...props,
    }),
  }),
);
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
    ref,
    className: cn("[&_tr]:border-b", className),
    ...props,
  }),
);
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
    ref,
    className: cn("[&_tr:last-child]:border-0", className),
    ...props,
  }),
);
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
    ref,
    className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props,
  }),
);
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
    ref,
    className: cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className,
    ),
    ...props,
  }),
);
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className,
    ),
    ...props,
  }),
);
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className,
    ),
    ...props,
  }),
);
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
    ref,
    className: cn("mt-4 text-sm text-muted-foreground", className),
    ...props,
  }),
);
TableCaption.displayName = "TableCaption";
function AdminDashboard() {
  const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
  const [userSearch, setUserSearch] = (0, import_react.useState)("");
  const [eventSearch, setEventSearch] = (0, import_react.useState)("");
  const [userRoleFilter, setUserRoleFilter] = (0, import_react.useState)("");
  const [eventStatusFilter, setEventStatusFilter] = (0, import_react.useState)("");
  const [userPage, setUserPage] = (0, import_react.useState)(1);
  const [eventPage, setEventPage] = (0, import_react.useState)(1);
  const [orderPage, setOrderPage] = (0, import_react.useState)(1);
  const [orderStatusFilter, setOrderStatusFilter] = (0, import_react.useState)("");
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => getAdminStats(),
  });
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users", userSearch, userRoleFilter, userPage],
    queryFn: () =>
      getAdminUsers({
        q: userSearch,
        role: userRoleFilter,
        page: String(userPage),
      }),
  });
  const { data: eventsData, isLoading: eventsLoading } = useQuery({
    queryKey: ["admin-events", eventSearch, eventStatusFilter, eventPage],
    queryFn: () =>
      getAdminEvents({
        q: eventSearch,
        status: eventStatusFilter,
        page: String(eventPage),
      }),
  });
  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["admin-orders", orderStatusFilter, orderPage],
    queryFn: () =>
      getAdminOrders({
        status: orderStatusFilter,
        page: String(orderPage),
      }),
  });
  const statusConfig = {
    draft: {
      variant: "outline",
      label: "Draft",
    },
    pending: {
      variant: "secondary",
      label: "Pending",
    },
    published: {
      variant: "default",
      label: "Published",
    },
    cancelled: {
      variant: "destructive",
      label: "Cancelled",
    },
    rejected: {
      variant: "destructive",
      label: "Rejected",
    },
  };
  const orderStatusConfig = {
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
  };
  const userRoles = ["customer", "organizer", "admin", "staff"];
  const eventStatuses = ["draft", "pending", "published", "cancelled", "rejected"];
  const orderStatuses = ["paid", "pending", "failed", "expired", "refunded"];
  if (statsLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "container mx-auto px-4 py-8",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "animate-pulse space-y-8",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "grid grid-cols-1 md:grid-cols-4 gap-6",
          children: [...Array(4)].map((_, i) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              Card,
              {
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                  className: "pt-6",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "h-8 bg-muted rounded w-1/2 mb-2",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "h-12 bg-muted rounded",
                    }),
                  ],
                }),
              },
              i,
            ),
          ),
        }),
      }),
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "font-display text-3xl font-bold",
            children: "Admin Dashboard",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-muted-foreground mt-1",
            children: "Platform administration and moderation",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid grid-cols-1 md:grid-cols-4 gap-6 mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
              className: "pt-6",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Total Users",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.totalUsers ?? 0,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
                    className: "h-10 w-10 text-muted-foreground/50",
                  }),
                ],
              }),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
              className: "pt-6",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Total Events",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.totalEvents ?? 0,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                    className: "h-10 w-10 text-primary/50",
                  }),
                ],
              }),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
              className: "pt-6",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Total Orders",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.totalOrders ?? 0,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
                    className: "h-10 w-10 text-muted-foreground/50",
                  }),
                ],
              }),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
              className: "pt-6",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Total Revenue",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-3xl font-bold",
                        children: ["₦", (stats?.totalRevenue ?? 0).toLocaleString()],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
                    className: "h-10 w-10 text-primary/50",
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
        defaultValue: "overview",
        onValueChange: setActiveTab,
        className: "w-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
            className: "grid w-full grid-cols-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "overview",
                children: "Overview",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "users",
                children: "Users",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "events",
                children: "Events",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "orders",
                children: "Orders",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "overview",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "space-y-6",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        children: "Quick Actions",
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                      className: "pt-0",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            variant: "outline",
                            asChild: true,
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                              to: "/organizer",
                              children: "Create Test Event",
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            variant: "outline",
                            asChild: true,
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                              to: "/discover",
                              children: "Browse Events",
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            variant: "outline",
                            asChild: true,
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                              to: "/account",
                              children: "View Account",
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        children: "Platform Health",
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                      className: "pt-0",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4 text-center",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "p-4 bg-gray-800/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-2xl font-bold",
                                children: "Operational",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-sm text-muted-foreground",
                                children: "Database",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "p-4 bg-gray-800/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-2xl font-bold",
                                children: "Operational",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-sm text-muted-foreground",
                                children: "Payments",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "p-4 bg-gray-800/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-2xl font-bold",
                                children: "Operational",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "text-sm text-muted-foreground",
                                children: "Auth",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "users",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        children: "User Management",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            placeholder: "Search users...",
                            value: userSearch,
                            onChange: (e) => setUserSearch(e.target.value),
                            className: "w-64",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                            value: userRoleFilter,
                            onValueChange: setUserRoleFilter,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                                className: "w-40",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                                  placeholder: "All roles",
                                }),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                                    value: "",
                                    children: "All roles",
                                  }),
                                  userRoles.map((r) =>
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      SelectItem,
                                      {
                                        value: r,
                                        children: r,
                                      },
                                      r,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                  className: "pt-0",
                  children: usersLoading
                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "animate-pulse",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "h-64 bg-muted",
                        }),
                      })
                    : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "overflow-x-auto",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
                                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "User",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Roles",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Organizer Status",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Joined",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        className: "text-right",
                                        children: "Actions",
                                      }),
                                    ],
                                  }),
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
                                  children: usersData?.users.map((user) =>
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                      TableRow,
                                      {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                              "div",
                                              {
                                                children: [
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                    className: "font-medium",
                                                    children: user.full_name || "Unnamed",
                                                  }),
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: user.email,
                                                  }),
                                                ],
                                              },
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                              "div",
                                              {
                                                className: "flex flex-wrap gap-1",
                                                children: [
                                                  user.roles.map((role) =>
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
                                                  user.roles.length === 0 &&
                                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                      Badge,
                                                      {
                                                        variant: "outline",
                                                        children: "customer",
                                                      },
                                                    ),
                                                ],
                                              },
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: user.organizers
                                              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                                                  variant:
                                                    user.organizers.verification_status ===
                                                    "verified"
                                                      ? "default"
                                                      : "secondary",
                                                  children: user.organizers.verification_status,
                                                })
                                              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                  "span",
                                                  {
                                                    className: "text-muted-foreground",
                                                    children: "—",
                                                  },
                                                ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: format(
                                              new Date(user.created_at),
                                              "MMM d, yyyy",
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            className: "text-right",
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              "div",
                                              {
                                                className: "flex items-center justify-end gap-1",
                                                children: userRoles.map((role) =>
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                    Button,
                                                    {
                                                      variant: user.roles.includes(role)
                                                        ? "default"
                                                        : "outline",
                                                      size: "sm",
                                                      onClick: () =>
                                                        updateUserRole({
                                                          userId: user.id,
                                                          role,
                                                          action: user.roles.includes(role)
                                                            ? "remove"
                                                            : "add",
                                                        }),
                                                      children: role,
                                                    },
                                                    role,
                                                  ),
                                                ),
                                              },
                                            ),
                                          }),
                                        ],
                                      },
                                      user.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          }),
                          usersData &&
                            usersData.totalPages > 1 &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex items-center justify-center gap-2 mt-4",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: userPage === 1,
                                  onClick: () => setUserPage((p) => p - 1),
                                  children: "Previous",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                  className: "px-4 text-sm text-muted-foreground",
                                  children: ["Page ", userPage, " of ", usersData.totalPages],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: userPage === usersData.totalPages,
                                  onClick: () => setUserPage((p) => p + 1),
                                  children: "Next",
                                }),
                              ],
                            }),
                        ],
                      }),
                }),
              ],
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "events",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        children: "Event Moderation",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            placeholder: "Search events...",
                            value: eventSearch,
                            onChange: (e) => setEventSearch(e.target.value),
                            className: "w-64",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                            value: eventStatusFilter,
                            onValueChange: setEventStatusFilter,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                                className: "w-40",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                                  placeholder: "All statuses",
                                }),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                                    value: "",
                                    children: "All statuses",
                                  }),
                                  eventStatuses.map((s) =>
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      SelectItem,
                                      {
                                        value: s,
                                        children: s,
                                      },
                                      s,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                  className: "pt-0",
                  children: eventsLoading
                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "animate-pulse",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "h-64 bg-muted",
                        }),
                      })
                    : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "overflow-x-auto",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
                                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Event",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Organizer",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Category",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Status",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Date",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        className: "text-right",
                                        children: "Actions",
                                      }),
                                    ],
                                  }),
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
                                  children: eventsData?.events.map((event) => {
                                    const config = statusConfig[event.status] ?? {
                                      variant: "outline",
                                      label: event.status,
                                    };
                                    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                      TableRow,
                                      {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                              "div",
                                              {
                                                children: [
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                    className: "font-medium",
                                                    children: event.name,
                                                  }),
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: event.city,
                                                  }),
                                                ],
                                              },
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
                                            children: [
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                className: "font-medium",
                                                children:
                                                  event.organizers?.business_name || "Unknown",
                                              }),
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: event.profiles?.email || "",
                                              }),
                                            ],
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: event.category,
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              Badge,
                                              {
                                                variant: config.variant,
                                                children: config.label,
                                              },
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: format(
                                              new Date(event.starts_at),
                                              "MMM d, yyyy",
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            className: "text-right",
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              "div",
                                              {
                                                className: "flex items-center justify-end gap-1",
                                                children: eventStatuses
                                                  .filter((s) => s !== event.status)
                                                  .map((status) =>
                                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                      Button,
                                                      {
                                                        variant: "outline",
                                                        size: "sm",
                                                        onClick: () =>
                                                          updateEventStatus({
                                                            eventId: event.id,
                                                            status,
                                                          }),
                                                        children: status,
                                                      },
                                                      status,
                                                    ),
                                                  ),
                                              },
                                            ),
                                          }),
                                        ],
                                      },
                                      event.id,
                                    );
                                  }),
                                }),
                              ],
                            }),
                          }),
                          eventsData &&
                            eventsData.totalPages > 1 &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex items-center justify-center gap-2 mt-4",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: eventPage === 1,
                                  onClick: () => setEventPage((p) => p - 1),
                                  children: "Previous",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                  className: "px-4 text-sm text-muted-foreground",
                                  children: ["Page ", eventPage, " of ", eventsData.totalPages],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: eventPage === eventsData.totalPages,
                                  onClick: () => setEventPage((p) => p + 1),
                                  children: "Next",
                                }),
                              ],
                            }),
                        ],
                      }),
                }),
              ],
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "orders",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        children: "Order Management",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "flex items-center gap-2",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                          value: orderStatusFilter,
                          onValueChange: setOrderStatusFilter,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                              className: "w-40",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                                placeholder: "All statuses",
                              }),
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                                  value: "",
                                  children: "All statuses",
                                }),
                                orderStatuses.map((s) =>
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    SelectItem,
                                    {
                                      value: s,
                                      children: s,
                                    },
                                    s,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                  className: "pt-0",
                  children: ordersLoading
                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "animate-pulse",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "h-64 bg-muted",
                        }),
                      })
                    : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "overflow-x-auto",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
                                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Order",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Customer",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Event",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Amount",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Status",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
                                        children: "Date",
                                      }),
                                    ],
                                  }),
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
                                  children: ordersData?.orders.map((order) => {
                                    const config = orderStatusConfig[order.payment_status] ?? {
                                      variant: "outline",
                                      label: order.payment_status,
                                    };
                                    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                      TableRow,
                                      {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
                                            children: [
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                className: "font-medium",
                                                children: order.transaction_reference,
                                              }),
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: [order.id.slice(0, 8), "..."],
                                              }),
                                            ],
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
                                            children: [
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                className: "font-medium",
                                                children: order.profiles?.full_name || "Unknown",
                                              }),
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: order.profiles?.email || "",
                                              }),
                                            ],
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: order.events?.name || "Unknown",
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
                                            className: "font-medium",
                                            children: ["₦", order.amount_ngn.toLocaleString()],
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              Badge,
                                              {
                                                variant: config.variant,
                                                children: config.label,
                                              },
                                            ),
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
                                            children: format(
                                              new Date(order.created_at),
                                              "MMM d, yyyy",
                                            ),
                                          }),
                                        ],
                                      },
                                      order.id,
                                    );
                                  }),
                                }),
                              ],
                            }),
                          }),
                          ordersData &&
                            ordersData.totalPages > 1 &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex items-center justify-center gap-2 mt-4",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: orderPage === 1,
                                  onClick: () => setOrderPage((p) => p - 1),
                                  children: "Previous",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                  className: "px-4 text-sm text-muted-foreground",
                                  children: ["Page ", orderPage, " of ", ordersData.totalPages],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                                  variant: "outline",
                                  size: "sm",
                                  disabled: orderPage === ordersData.totalPages,
                                  onClick: () => setOrderPage((p) => p + 1),
                                  children: "Next",
                                }),
                              ],
                            }),
                        ],
                      }),
                }),
              ],
            }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" }),
    ],
  });
}
//#endregion
export { AdminDashboard as component };
