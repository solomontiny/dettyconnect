import { r as __toESM } from "../_runtime.mjs";
import {
  a as DialogOverlay$1,
  c as DialogTrigger$1,
  i as DialogDescription$1,
  n as DialogClose,
  o as DialogPortal$1,
  r as DialogContent$1,
  s as DialogTitle$1,
  t as Dialog$1,
} from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { n as CardContent, t as Card } from "./card-CXm78Qug.mjs";
import { t as Badge } from "./badge-CeG5dF9z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import {
  D as FileText,
  O as Eye,
  _ as Plus,
  a as Trash2,
  c as SquarePen,
  i as TrendingUp,
  j as DollarSign,
  o as Ticket,
  t as X,
} from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-Bo5C5yXL.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import {
  a as SelectValue,
  i as SelectTrigger,
  n as SelectContent,
  r as SelectItem,
  t as Select,
} from "./select-sflMJV_N.mjs";
import { t as Label } from "./label-J8Oh7PpX.mjs";
import {
  a as getOrganizerStats,
  i as getOrganizerEvents,
  n as createEvent,
  o as updateEvent,
  r as deleteEvent,
} from "./organizer-CwO619aS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-_If1QTQ5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    ),
    ...props,
  }),
);
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
        ref,
        className: cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg",
          className,
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
            className:
              "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "sr-only",
                children: "Close",
              }),
            ],
          }),
        ],
      }),
    ],
  }),
);
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
    ...props,
  });
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props,
  });
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props,
  }),
);
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props,
  }),
);
DialogDescription.displayName = DialogDescription$1.displayName;
function OrganizerDashboard() {
  const { data: events, isLoading: eventsLoading } = useQuery({
    queryKey: ["organizer-events"],
    queryFn: () => getOrganizerEvents(),
  });
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["organizer-stats"],
    queryFn: () => getOrganizerStats(),
  });
  const [activeTab, setActiveTab] = (0, import_react.useState)("events");
  const [createDialogOpen, setCreateDialogOpen] = (0, import_react.useState)(false);
  const [editingEvent, setEditingEvent] = (0, import_react.useState)(null);
  const [formData, setFormData] = (0, import_react.useState)({
    name: "",
    description: "",
    category: "",
    starts_at: "",
    ends_at: "",
    venue: "",
    address: "",
    city: "Lagos",
  });
  const categories = [
    "Music",
    "Food & Drink",
    "Technology",
    "Arts",
    "Sports",
    "Business",
    "Networking",
    "Festival",
  ];
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await updateEvent({
          id: editingEvent.id,
          ...formData,
        });
        toast.success("Event updated!");
      } else {
        await createEvent(formData);
        toast.success("Event created! Add ticket types next.");
      }
      setCreateDialogOpen(false);
      setEditingEvent(null);
      setFormData({
        name: "",
        description: "",
        category: "",
        starts_at: "",
        ends_at: "",
        venue: "",
        address: "",
        city: "Lagos",
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save event");
    }
  };
  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      description: event.description,
      category: event.category,
      starts_at: event.starts_at.slice(0, 16),
      ends_at: event.ends_at?.slice(0, 16) || "",
      venue: event.venue,
      address: event.address,
      city: event.city,
    });
    setCreateDialogOpen(true);
  };
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteEvent({ id });
      toast.success("Event deleted");
    } catch (error) {
      toast.error("Failed to delete event");
    }
  };
  const statusConfig = {
    draft: {
      variant: "outline",
      label: "Draft",
    },
    pending: {
      variant: "secondary",
      label: "Pending Review",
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
  if (statsLoading || eventsLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "container mx-auto px-4 py-8",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "animate-pulse space-y-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "h-64 bg-muted rounded",
          }),
        ],
      }),
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex items-center justify-between mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "font-display text-3xl font-bold",
                children: "Organizer Dashboard",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-muted-foreground mt-1",
                children: "Manage your events and track performance",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
            open: createDialogOpen,
            onOpenChange: setCreateDialogOpen,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
                asChild: true,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                  className: "gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }),
                    "Create Event",
                  ],
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
                className: "max-w-2xl max-h-[90vh] overflow-y-auto",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
                      children: editingEvent ? "Edit Event" : "Create New Event",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-4 p-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "name",
                            children: "Event Name",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "name",
                            value: formData.name,
                            onChange: (e) =>
                              setFormData({
                                ...formData,
                                name: e.target.value,
                              }),
                            required: true,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "description",
                            children: "Description",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                            id: "description",
                            className: "w-full min-h-[100px] p-3 border rounded-md",
                            value: formData.description,
                            onChange: (e) =>
                              setFormData({
                                ...formData,
                                description: e.target.value,
                              }),
                            required: true,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "category",
                            children: "Category",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                            value: formData.category,
                            onValueChange: (v) =>
                              setFormData({
                                ...formData,
                                category: v,
                              }),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
                                  placeholder: "Select category",
                                }),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
                                children: categories.map((c) =>
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    SelectItem,
                                    {
                                      value: c,
                                      children: c,
                                    },
                                    c,
                                  ),
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "grid grid-cols-2 gap-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "space-y-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                                htmlFor: "starts_at",
                                children: "Start Date & Time",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                                id: "starts_at",
                                type: "datetime-local",
                                value: formData.starts_at,
                                onChange: (e) =>
                                  setFormData({
                                    ...formData,
                                    starts_at: e.target.value,
                                  }),
                                required: true,
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "space-y-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                                htmlFor: "ends_at",
                                children: "End Date & Time",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                                id: "ends_at",
                                type: "datetime-local",
                                value: formData.ends_at,
                                onChange: (e) =>
                                  setFormData({
                                    ...formData,
                                    ends_at: e.target.value,
                                  }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "venue",
                            children: "Venue",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "venue",
                            value: formData.venue,
                            onChange: (e) =>
                              setFormData({
                                ...formData,
                                venue: e.target.value,
                              }),
                            required: true,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "address",
                            children: "Address",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "address",
                            value: formData.address,
                            onChange: (e) =>
                              setFormData({
                                ...formData,
                                address: e.target.value,
                              }),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                            htmlFor: "city",
                            children: "City",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "city",
                            value: formData.city,
                            onChange: (e) =>
                              setFormData({
                                ...formData,
                                city: e.target.value,
                              }),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            type: "button",
                            variant: "outline",
                            onClick: () => {
                              setCreateDialogOpen(false);
                              setEditingEvent(null);
                            },
                            children: "Cancel",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            type: "submit",
                            disabled: eventsLoading,
                            children: editingEvent ? "Update Event" : "Create Event",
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
                        children: "Total Events",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.totalEvents ?? 0,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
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
                        children: "Published",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.publishedEvents ?? 0,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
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
                        children: "Tickets Sold",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-3xl font-bold",
                        children: stats?.totalTickets ?? 0,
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
                        children: "Revenue",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className: "text-3xl font-bold",
                        children: ["₦", (stats?.totalRevenue ?? 0).toLocaleString()],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
                    className: "h-10 w-10 text-primary/50",
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
        defaultValue: "events",
        onValueChange: setActiveTab,
        className: "w-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
            className: "grid w-full grid-cols-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "events",
                children: "My Events",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "tickets",
                children: "Tickets",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
                value: "analytics",
                children: "Analytics",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "events",
            className: "mt-6",
            children:
              events && events.length > 0
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "space-y-4",
                    children: events.map((event) => {
                      const config = statusConfig[event.status] ?? {
                        variant: "outline",
                        label: event.status,
                      };
                      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Card,
                        {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                            className: "pt-6",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className:
                                "flex flex-col md:flex-row md:items-center justify-between gap-4",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className: "flex items-center gap-4",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                      className:
                                        "w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0",
                                      children: event.banner_url
                                        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                                            src: event.banner_url,
                                            alt: event.name,
                                            className: "w-full h-full object-cover",
                                          })
                                        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                            className:
                                              "w-full h-full flex items-center justify-center",
                                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              FileText,
                                              { className: "h-8 w-8 text-muted-foreground" },
                                            ),
                                          }),
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                                              className: "font-semibold",
                                              children: event.name,
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                                              variant: config.variant,
                                              children: config.label,
                                            }),
                                          ],
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                          className: "text-sm text-muted-foreground",
                                          children: format(
                                            new Date(event.starts_at),
                                            "EEE, MMM d, yyyy h:mm a",
                                          ),
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                          className: "text-sm text-muted-foreground",
                                          children: [event.venue, ", ", event.city],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className:
                                    "flex items-center gap-4 text-sm text-muted-foreground",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                      children: ["🎫 ", event._count.tickets, " tickets"],
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                      children: ["💰 ₦", event.revenue.toLocaleString()],
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                                          to: `/organizer/events/${event.id}/tickets`,
                                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                            Button,
                                            {
                                              variant: "ghost",
                                              size: "sm",
                                              className: "gap-1",
                                              children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                  Ticket,
                                                  { className: "h-3.5 w-3.5" },
                                                ),
                                                "Tickets",
                                              ],
                                            },
                                          ),
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                          variant: "ghost",
                                          size: "sm",
                                          className: "gap-1",
                                          onClick: () => handleEdit(event),
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, {
                                              className: "h-3.5 w-3.5",
                                            }),
                                            "Edit",
                                          ],
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                          variant: "ghost",
                                          size: "sm",
                                          className: "gap-1 text-destructive",
                                          onClick: () => handleDelete(event.id),
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
                                              className: "h-3.5 w-3.5",
                                            }),
                                            "Delete",
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                        },
                        event.id,
                      );
                    }),
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "text-center py-16",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
                        className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                        className: "text-xl font-semibold mb-2",
                        children: "No events yet",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-muted-foreground mb-6",
                        children: "Create your first event to start selling tickets",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                        onClick: () => setCreateDialogOpen(true),
                        className: "gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                            className: "h-4 w-4",
                          }),
                          "Create Event",
                        ],
                      }),
                    ],
                  }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "tickets",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "text-center py-16",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                  className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  className: "text-xl font-semibold mb-2",
                  children: "Ticket Management",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-muted-foreground mb-6",
                  children: "Select an event from the Events tab to manage its ticket types",
                }),
              ],
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
            value: "analytics",
            className: "mt-6",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "text-center py-16",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
                  className: "h-16 w-16 text-muted-foreground/50 mx-auto mb-4",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  className: "text-xl font-semibold mb-2",
                  children: "Analytics",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-muted-foreground mb-6",
                  children: "Detailed analytics coming soon",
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
export { OrganizerDashboard as component };
