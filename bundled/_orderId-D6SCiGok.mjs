import { r as __toESM } from "./_runtime.mjs";
import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import { C as useParams, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { n as getOrderForCheckout, r as initializePaystackPayment } from "./_orderId-Rlr3paSH.mjs";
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
import { t as Separator } from "./_ssr/separator-BVbJxk9W.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import {
  F as CircleCheckBig,
  G as ArrowLeft,
  I as CircleAlert,
  M as CreditCard,
  N as Clock,
  T as LoaderCircle,
  V as Calendar,
  b as MapPin,
  o as Ticket,
  u as Shield,
} from "./_libs/lucide-react.mjs";
import { t as format } from "./_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_orderId-D6SCiGok.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CheckoutPage() {
  const { orderId } = useParams({
    from: "/checkout/$orderId",
    strict: true,
  });
  const {
    data: order,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["checkout-order", orderId],
    queryFn: () => getOrderForCheckout(orderId),
    enabled: !!orderId,
  });
  const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
  const [paymentInitialized, setPaymentInitialized] = (0, import_react.useState)(false);
  const initializePaystack = async () => {
    if (!order) return;
    setIsProcessing(true);
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("email")
        .eq("id", order.user_id)
        .single();
      const origin = window.location.origin;
      const result = await initializePaystackPayment({
        orderId,
        email: profile?.email || "",
        origin,
      });
      if (result.authorizationUrl) {
        setPaymentInitialized(true);
        window.location.href = result.authorizationUrl;
      } else toast.error("Failed to initialize payment");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to initialize payment");
    } finally {
      setIsProcessing(false);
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
          children: "Loading order details...",
        }),
      ],
    });
  if (error || !order)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container mx-auto px-4 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
          className: "h-16 w-16 text-destructive/50 mx-auto mb-4",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-2xl font-bold mb-2",
          children: "Order Not Found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "text-muted-foreground mb-6",
          children: "The order you're looking for doesn't exist or you don't have access to it.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
          to: "/account",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
            variant: "outline",
            className: "gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
              "Back to Account",
            ],
          }),
        }),
      ],
    });
  const event = order.events;
  const items = order.order_items;
  const isPaid = order.payment_status === "paid";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-8 md:py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mb-8",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/account",
            className:
              "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
              "Back to Account",
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "font-display text-3xl font-bold",
            children: "Checkout",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
            className: "text-muted-foreground mt-1",
            children: ["Complete your purchase for ", event.name],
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
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-start justify-between",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
                              variant: "secondary",
                              className: "mb-2",
                              children: event.category || "Event",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                              className: "text-xl",
                              children: event.name,
                            }),
                          ],
                        }),
                        event.banner_url &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                            src: event.banner_url,
                            alt: event.name,
                            className: "w-24 h-24 object-cover rounded-lg",
                          }),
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
                                children: format(new Date(event.starts_at), "EEEE, MMMM d, yyyy"),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                className: "text-sm text-muted-foreground",
                                children: [
                                  format(new Date(event.starts_at), "h:mm a"),
                                  " -",
                                  " ",
                                  event.ends_at ? format(new Date(event.ends_at), "h:mm a") : "TBA",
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
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                        className: "font-semibold",
                        children: "Tickets",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "space-y-3",
                        children: items.map((item, index) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "div",
                            {
                              className:
                                "flex items-center justify-between p-3 bg-muted/30 rounded-lg",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className: "flex items-center gap-3",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                      className: "h-5 w-5 text-primary",
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                          className: "font-medium",
                                          children: item.ticket_types.name,
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                          className: "text-sm text-muted-foreground",
                                          children: ["× ", item.quantity],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                  className: "font-medium",
                                  children: [
                                    "₦",
                                    (item.unit_price_ngn * item.quantity).toLocaleString(),
                                  ],
                                }),
                              ],
                            },
                            index,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                      children: "Payment Method",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                    className: "pt-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                        onClick: initializePaystack,
                        disabled: isProcessing || isPaid || paymentInitialized,
                        className: "w-full gap-2",
                        size: "lg",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
                            className: "h-5 w-5",
                          }),
                          isProcessing
                            ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                import_jsx_runtime.Fragment,
                                {
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                      className: "h-5 w-5 animate-spin",
                                    }),
                                    "Initializing Paystack...",
                                  ],
                                },
                              )
                            : isPaid
                              ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  import_jsx_runtime.Fragment,
                                  {
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
                                        className: "h-5 w-5",
                                      }),
                                      "Already Paid",
                                    ],
                                  },
                                )
                              : paymentInitialized
                                ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                    import_jsx_runtime.Fragment,
                                    {
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                          className: "h-5 w-5 animate-spin",
                                        }),
                                        "Redirecting to Paystack...",
                                      ],
                                    },
                                  )
                                : `Pay ₦${order.amount_ngn.toLocaleString()} with Paystack`,
                        ],
                      }),
                      isPaid &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "mt-4 p-4 bg-gray-800/50 border border-gray-700 rounded-lg",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-3 text-green-600 dark:text-green-400",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
                                className: "h-5 w-5",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className: "font-medium",
                                    children: "Payment confirmed!",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                    className: "text-sm",
                                    children: [
                                      "Your tickets have been issued. Check the",
                                      " ",
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                                        to: "/account",
                                        className: "underline",
                                        children: "My Tickets",
                                      }),
                                      " ",
                                      "section.",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "mt-6 space-y-3 text-sm text-muted-foreground",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
                                className: "h-4 w-4",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Secure payment powered by Paystack",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
                                className: "h-4 w-4",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Payment session expires in 30 minutes",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                className: "h-4 w-4",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Tickets delivered instantly after payment",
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "lg:col-span-1",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
              className: "sticky top-24",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                    className: "text-lg",
                    children: "Order Summary",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
                  className: "pt-0 space-y-4",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "space-y-2",
                      children: items.map((item, index) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "div",
                          {
                            className: "flex justify-between text-sm",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                className: "text-muted-foreground",
                                children: [item.ticket_types.name, " × ", item.quantity],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                children: [
                                  "₦",
                                  (item.unit_price_ngn * item.quantity).toLocaleString(),
                                ],
                              }),
                            ],
                          },
                          index,
                        ),
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "flex justify-between font-semibold text-lg",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                          className: "text-primary",
                          children: ["₦", order.amount_ngn.toLocaleString()],
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-muted-foreground text-center",
                      children: "Includes all fees. No hidden charges.",
                    }),
                  ],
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
export { CheckoutPage as component };
