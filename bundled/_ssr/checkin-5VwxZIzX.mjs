import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-CXm78Qug.mjs";
import { t as Badge } from "./badge-CeG5dF9z.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import {
  B as Camera,
  F as CircleCheckBig,
  I as CircleAlert,
  P as CircleX,
  h as RefreshCw,
  m as ScanLine,
  o as Ticket,
  r as User,
} from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import { t as Label } from "./label-J8Oh7PpX.mjs";
import { n as getOrganizerEventsForCheckin } from "./checkin-BTNpFTAN.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/checkin-5VwxZIzX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var validateTicket = async ({ ticketNumber, eventId }) => {
  const { data: ticket, error: ticketError } = await fetch(
    `${processModule.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/tickets`,
    {
      method: "GET",
      headers: {
        apikey: processModule.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${processModule.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    },
  )
    .then((res) => res.json())
    .then((data) => {
      return data.find((t) => t.ticket_number === ticketNumber);
    });
  if (!ticket)
    return {
      valid: false,
      status: "invalid",
      message: "Ticket not found",
      ticket: null,
    };
  if (ticket.event_id !== eventId)
    return {
      valid: false,
      status: "wrong_event",
      message: "Ticket is for a different event",
      ticket: null,
    };
  if (ticket.status === "used")
    return {
      valid: false,
      status: "already_used",
      message: "Ticket already used",
      ticket: null,
    };
  if (ticket.status !== "valid")
    return {
      valid: false,
      status: "invalid",
      message: `Ticket status: ${ticket.status}`,
      ticket: null,
    };
  return {
    valid: true,
    status: "valid",
    message: "Ticket validated successfully",
    ticket: {
      id: ticket.id,
      ticket_number: ticket.ticket_number,
      event_id: ticket.event_id,
      event_name: ticket.events?.name || "",
      ticket_type: ticket.ticket_types?.name || "",
      user_name: ticket.profiles?.full_name || "",
    },
  };
};
function CheckinPage() {
  const { data: events, isLoading: eventsLoading } = useQuery({
    queryKey: ["organizer-events-checkin"],
    queryFn: () => getOrganizerEventsForCheckin(),
  });
  const [selectedEventId, setSelectedEventId] = (0, import_react.useState)(null);
  const [ticketNumber, setTicketNumber] = (0, import_react.useState)("");
  const [isScanning, setIsScanning] = (0, import_react.useState)(false);
  const [scanResult, setScanResult] = (0, import_react.useState)(null);
  const videoRef = (0, import_react.useRef)(null);
  const streamRef = (0, import_react.useRef)(null);
  const startScanner = async () => {
    if (!videoRef.current) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setIsScanning(true);
      toast.info("Camera started. Please use manual entry for now.");
    } catch (err) {
      toast.error("Camera access denied");
      console.error(err);
    }
  };
  const handleManualValidate = async () => {
    if (!ticketNumber.trim() || !selectedEventId) {
      toast.error("Enter ticket number and select event");
      return;
    }
    try {
      const result = await validateTicket({
        ticketNumber: ticketNumber.trim(),
        eventId: selectedEventId,
      });
      setScanResult(result);
      if (result.valid)
        toast.success(`Valid ticket: ${result.ticket?.user_name} - ${result.ticket?.ticket_type}`);
      else toast.error(result.message);
      setTicketNumber("");
    } catch (err) {
      toast.error("Validation failed");
      console.error(err);
    }
  };
  const stopScanner = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };
  (0, import_react.useEffect)(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);
  const statusConfig = {
    valid: {
      color: "bg-green-500/10 text-green-500 border-green-500/20",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "h-5 w-5" }),
      label: "Valid",
    },
    already_used: {
      color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-5 w-5" }),
      label: "Already Used",
    },
    invalid: {
      color: "bg-destructive/10 text-destructive border-destructive/20",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5" }),
      label: "Invalid",
    },
    wrong_event: {
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5" }),
      label: "Wrong Event",
    },
    unauthorized: {
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5" }),
      label: "Unauthorized",
    },
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "font-display text-3xl font-bold",
            children: "Ticket Check-in",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "text-muted-foreground mt-1",
            children: "Scan or enter ticket numbers to validate entry",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "lg:col-span-2 space-y-6",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                      children: "Scanner",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                    className: "pt-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "relative aspect-video bg-black rounded-lg overflow-hidden",
                        children: [
                          isScanning && videoRef.current
                            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
                                ref: videoRef,
                                className: "w-full h-full object-cover",
                                playsInline: true,
                                muted: true,
                              })
                            : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className:
                                  "w-full h-full flex flex-col items-center justify-center text-white",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, {
                                    className: "h-16 w-16 mb-4 opacity-50",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "text-lg",
                                    children: "Camera inactive",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "text-sm opacity-70",
                                    children: "Select an event and start scanning",
                                  }),
                                ],
                              }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className:
                              "absolute inset-0 flex items-center justify-center pointer-events-none",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className: "w-3/4 h-1/2 border-2 border-white/50 rounded-lg",
                            }),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "mt-4 flex flex-col sm:flex-row gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            onClick: isScanning ? stopScanner : startScanner,
                            disabled: !selectedEventId || eventsLoading,
                            className: "flex-1 gap-2",
                            variant: isScanning ? "destructive" : "default",
                            size: "lg",
                            children: isScanning
                              ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  import_jsx_runtime.Fragment,
                                  {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
                                        className: "h-5 w-5 animate-spin",
                                      }),
                                      "Stop Scanning",
                                    ],
                                  },
                                )
                              : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  import_jsx_runtime.Fragment,
                                  {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
                                        className: "h-5 w-5",
                                      }),
                                      "Start Scanner",
                                    ],
                                  },
                                ),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                            onClick: handleManualValidate,
                            disabled: !ticketNumber.trim() || !selectedEventId,
                            className: "flex-1 gap-2",
                            variant: "outline",
                            size: "lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                className: "h-5 w-5",
                              }),
                              "Validate Manually",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                      children: "Manual Entry",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                    className: "pt-0",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                              htmlFor: "event-select",
                              className: "block text-sm font-medium mb-2",
                              children: "Select Event",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                              id: "event-select",
                              value: selectedEventId || "",
                              onChange: (e) => setSelectedEventId(e.target.value || null),
                              disabled: eventsLoading,
                              className: "w-full p-3 border rounded-md bg-background",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                                  value: "",
                                  children: "Choose an event...",
                                }),
                                events?.map((event) =>
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                    "option",
                                    {
                                      value: event.id,
                                      children: [event.name, " (", event.status, ")"],
                                    },
                                    event.id,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                              htmlFor: "ticket-number",
                              className: "block text-sm font-medium mb-2",
                              children: "Ticket Number",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                              id: "ticket-number",
                              value: ticketNumber,
                              onChange: (e) => setTicketNumber(e.target.value),
                              placeholder: "Enter ticket number (e.g., DC-ABC123-DEF456-GHI789)",
                              className: "font-mono",
                              disabled: isScanning,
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "lg:col-span-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                          className: "h-5 w-5",
                        }),
                        "Last Scan Result",
                      ],
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                    className: "pt-0",
                    children: scanResult
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "space-y-4",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: `p-4 rounded-lg border flex items-center gap-3 ${statusConfig[scanResult.status]?.color || "bg-muted border-border"}`,
                              children: [
                                statusConfig[scanResult.status]?.icon,
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className: "font-semibold capitalize",
                                  children: statusConfig[scanResult.status]?.label,
                                }),
                              ],
                            }),
                            scanResult.ticket &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "space-y-3 p-4 bg-muted/50 rounded-lg",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
                                        className: "h-5 w-5 text-primary",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: "Attendee",
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "font-medium",
                                            children: scanResult.ticket.user_name,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                        className: "h-5 w-5 text-primary",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: "Ticket Type",
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "font-medium",
                                            children: scanResult.ticket.ticket_type,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                        className: "h-5 w-5 text-primary",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: "Ticket Number",
                                          }),
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className: "font-mono text-sm",
                                            children: scanResult.ticket.ticket_number,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-sm text-muted-foreground text-center",
                              children: scanResult.message,
                            }),
                          ],
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "text-center py-12 text-muted-foreground",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, {
                              className: "h-16 w-16 mx-auto mb-4 opacity-30",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              children: "No scans yet",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-sm mt-1",
                              children: "Select an event and start scanning",
                            }),
                          ],
                        }),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                      children: "Quick Stats",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                    className: "pt-0",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        events?.map((event) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "div",
                            {
                              className:
                                "flex items-center justify-between p-3 bg-muted/50 rounded-lg",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className: "text-sm font-medium",
                                  children: event.name,
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                                  variant: event.status === "published" ? "default" : "secondary",
                                  children: event.status,
                                }),
                              ],
                            },
                            event.id,
                          ),
                        ),
                        (!events || events.length === 0) &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-center text-muted-foreground py-4",
                            children: "No events found",
                          }),
                      ],
                    }),
                  }),
                ],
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
export { CheckinPage as component };
