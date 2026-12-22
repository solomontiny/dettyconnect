import { r as __toESM } from "./_runtime.mjs";
import { C as useParams, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./_ssr/button-S9c43_wp.mjs";
import {
  a as CardTitle,
  i as CardHeader,
  n as CardContent,
  t as Card,
} from "./_ssr/card-CXm78Qug.mjs";
import { t as Badge } from "./_ssr/badge-CeG5dF9z.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Toaster$1 } from "./_ssr/sonner-DoFKumIW.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import {
  A as Download,
  F as CircleCheckBig,
  G as ArrowLeft,
  I as CircleAlert,
  T as LoaderCircle,
  V as Calendar,
  b as MapPin,
  f as Share2,
  g as QrCode,
  o as Ticket,
} from "./_libs/lucide-react.mjs";
import { t as format } from "./_libs/date-fns.mjs";
import { n as getTicketDetails } from "./_ticketId-CIQeKRse.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_ticketId-B9fbsCyF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TicketDetailPage() {
  const { ticketId } = useParams({
    from: "/tickets/$ticketId",
    strict: true,
  });
  const {
    data: ticket,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: !!ticketId,
  });
  const [qrCodeDataUrl, setQrCodeDataUrl] = (0, import_react.useState)(null);
  (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (!ticket) return;
    const generateQRCode = async () => {
      try {
        const QRCode = (
          await import("./_libs/qrcode.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))
        ).default;
        const data = JSON.stringify({
          ticketNumber: ticket.ticket_number,
          eventId: ticket.event_id,
          ticketId: ticket.id,
        });
        const dataUrl = await QRCode.toDataURL(data, {
          width: 256,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#ffffff",
          },
        });
        setQrCodeDataUrl(dataUrl);
      } catch (err) {
        console.error("QR generation failed:", err);
      }
    };
    generateQRCode();
  }, [ticket]);
  const downloadQR = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement("a");
    link.href = qrCodeDataUrl;
    link.download = `ticket-${ticket?.ticket_number}.png`;
    link.click();
  };
  const shareTicket = async () => {
    if (!ticket) return;
    try {
      await navigator.share({
        title: ticket.events.name,
        text: `My ticket for ${ticket.events.name}`,
        url: window.location.href,
      });
    } catch (err) {
      if (err.name !== "AbortError") toast.error("Failed to share");
    }
  };
  if (isLoading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container mx-auto px-4 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
          className: "h-12 w-12 animate-spin text-primary mx-auto mb-4",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "text-muted-foreground",
          children: "Loading ticket...",
        }),
      ],
    });
  if (error || !ticket)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container mx-auto px-4 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
          className: "h-16 w-16 text-destructive/50 mx-auto mb-4",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-2xl font-bold mb-2",
          children: "Ticket Not Found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "text-muted-foreground mb-6",
          children: "The ticket you're looking for doesn't exist or you don't have access to it.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
          to: "/account",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
            variant: "outline",
            className: "gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
              "Back to Tickets",
            ],
          }),
        }),
      ],
    });
  const event = ticket.events;
  const ticketType = ticket.ticket_types;
  const isValid = ticket.status === "valid";
  const isUsed = ticket.status === "used";
  const statusConfig = isValid
    ? {
        label: "Valid",
        color: "bg-primary/20 text-primary border-primary/20",
        icon: CircleCheckBig,
      }
    : isUsed
      ? {
          label: "Used",
          color: "bg-primary/20 text-primary border-primary/20",
          icon: CircleCheckBig,
        }
      : {
          label: ticket.status,
          color: "bg-gray-800 text-muted-foreground",
          icon: CircleAlert,
        };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "min-h-screen bg-gradient-to-b from-background to-muted",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "container mx-auto px-4 py-8 md:py-12",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/account",
            className:
              "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
              "Back to Tickets",
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "max-w-3xl mx-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "relative aspect-video md:aspect-[16/9] max-h-[400px] overflow-hidden rounded-xl mb-6",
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
                          className: "h-24 w-24 text-muted-foreground/50",
                        }),
                      }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "absolute bottom-0 left-0 right-0 p-6",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                            className: statusConfig.color,
                            children: statusConfig.label,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                            variant: "secondary",
                            children: event.category,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                        className: "font-display text-2xl md:text-3xl font-bold text-white mt-2",
                        children: event.name,
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8",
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
                            "Ticket Details",
                          ],
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                        className: "pt-0 space-y-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className:
                              "flex items-center justify-between p-4 bg-muted/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Ticket Type",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "font-medium",
                                    children: ticketType.name,
                                  }),
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className: "font-medium text-primary",
                                children:
                                  ticketType.price_ngn === 0
                                    ? "Free"
                                    : `₦${ticketType.price_ngn.toLocaleString()}`,
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className:
                              "flex items-center justify-between p-4 bg-muted/50 rounded-lg",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className: "text-sm text-muted-foreground",
                                  children: "Ticket Number",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className: "font-mono font-medium",
                                  children: ticket.ticket_number,
                                }),
                              ],
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className:
                              "flex items-center justify-between p-4 bg-muted/50 rounded-lg",
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className: "text-sm text-muted-foreground",
                                  children: "Purchased",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                  className: "font-medium",
                                  children: format(
                                    new Date(ticket.created_at),
                                    "MMM d, yyyy h:mm a",
                                  ),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
                          className: "flex items-center gap-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                              className: "h-5 w-5",
                            }),
                            "Event Details",
                          ],
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                        className: "pt-0 space-y-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-3 p-4 bg-muted/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                                className: "h-5 w-5 text-primary flex-shrink-0",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "font-medium",
                                    children: format(
                                      new Date(event.starts_at),
                                      "EEEE, MMMM d, yyyy",
                                    ),
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: [
                                      format(new Date(event.starts_at), "h:mm a"),
                                      " -",
                                      " ",
                                      event.ends_at
                                        ? format(new Date(event.ends_at), "h:mm a")
                                        : "TBA",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-3 p-4 bg-muted/50 rounded-lg",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
                                className: "h-5 w-5 text-primary flex-shrink-0",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "font-medium",
                                    children: event.venue,
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: event.city,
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
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                className: "mb-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
                          className: "h-5 w-5",
                        }),
                        "QR Code for Entry",
                      ],
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                    className: "pt-0",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "text-center py-8",
                      children: [
                        qrCodeDataUrl
                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className: "inline-block p-4 bg-white rounded-lg shadow",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                                src: qrCodeDataUrl,
                                alt: "QR Code for ticket entry",
                                className: "w-64 h-64",
                              }),
                            })
                          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "w-64 h-64 mx-auto bg-muted rounded-lg flex items-center justify-center",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                className: "h-8 w-8 animate-spin text-primary",
                              }),
                            }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "mt-4 text-sm text-muted-foreground",
                          children:
                            "Present this QR code at the venue for entry. Do not share this code with anyone.",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className:
                            "mt-6 flex flex-col sm:flex-row items-center justify-center gap-3",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                              variant: "outline",
                              className: "gap-2",
                              onClick: downloadQR,
                              disabled: !qrCodeDataUrl,
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
                                  className: "h-4 w-4",
                                }),
                                "Download QR",
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                              variant: "outline",
                              className: "gap-2",
                              onClick: shareTicket,
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
                                  className: "h-4 w-4",
                                }),
                                "Share",
                              ],
                            }),
                          ],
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
                      children: "Important Information",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                    className: "pt-0 space-y-3 text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3 p-3 bg-muted/50 rounded-lg",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
                            className: "h-5 w-5 text-green-500 flex-shrink-0 mt-0.5",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "font-medium text-foreground",
                                children: "Valid for one entry only",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                children: "This ticket cannot be reused once scanned at the venue.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3 p-3 bg-muted/50 rounded-lg",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                            className: "h-5 w-5 text-primary flex-shrink-0 mt-0.5",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "font-medium text-foreground",
                                children: "Arrive early",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                children:
                                  "Doors open 1 hour before the event start time. Late entry may not be guaranteed.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3 p-3 bg-muted/50 rounded-lg",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                            className: "h-5 w-5 text-primary flex-shrink-0 mt-0.5",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "font-medium text-foreground",
                                children: "Bring valid ID",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                children:
                                  "You may be asked to present a government-issued ID matching the ticket holder name.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3 p-3 bg-muted/50 rounded-lg",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
                            className: "h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "font-medium text-foreground",
                                children: "No refunds after entry",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                children:
                                  "Once your ticket has been scanned, refunds are not available for any reason.",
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" }),
    ],
  });
}
//#endregion
export { TicketDetailPage as component };
