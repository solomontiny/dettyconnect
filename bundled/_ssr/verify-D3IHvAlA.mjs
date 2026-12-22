import { r as __toESM } from "../_runtime.mjs";
import { w as useLoaderData } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { a as CardTitle, n as CardContent, t as Card } from "./card-CXm78Qug.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import {
  F as CircleCheckBig,
  I as CircleAlert,
  T as LoaderCircle,
  o as Ticket,
} from "../_libs/lucide-react.mjs";
import { n as verifyPaystackPayment } from "./verify-Ckmm_9mU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-D3IHvAlA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VerifyPage() {
  const { success, message, ticketsIssued } = useLoaderData();
  const [isVerifying, setIsVerifying] = (0, import_react.useState)(true);
  const [result, setResult] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get("reference");
    const orderId = params.get("orderId");
    if (!reference || !orderId) {
      setResult({
        success: false,
        orderId: "",
        message: "Invalid verification request",
      });
      setIsVerifying(false);
      return;
    }
    verifyPaystackPayment({
      orderId,
      reference,
    })
      .then(setResult)
      .catch((err) =>
        setResult({
          success: false,
          orderId,
          message: err.message,
        }),
      )
      .finally(() => setIsVerifying(false));
  }, []);
  if (isVerifying)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "container mx-auto px-4 py-16 text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
          className: "h-12 w-12 animate-spin text-primary mx-auto mb-4",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "text-muted-foreground",
          children: "Verifying payment...",
        }),
      ],
    });
  const isSuccess = result?.success ?? false;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "container mx-auto px-4 py-16",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "max-w-md mx-auto",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
            className: "pt-6 text-center",
            children: [
              isSuccess
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
                        className: "h-16 w-16 text-green-500 mx-auto mb-4",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        className: "text-2xl",
                        children: "Payment Verified",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-muted-foreground mt-2 mb-6",
                        children: result.message,
                      }),
                      ticketsIssued &&
                        ticketsIssued > 0 &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "mb-6 p-4 bg-green-500/10 rounded-lg",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                            className: "font-medium text-green-600",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, {
                                className: "inline h-4 w-4 mr-2",
                              }),
                              ticketsIssued,
                              " ticket",
                              ticketsIssued > 1 ? "s" : "",
                              " issued",
                            ],
                          }),
                        }),
                    ],
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
                        className: "h-16 w-16 text-destructive mx-auto mb-4",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                        className: "text-2xl",
                        children: "Verification Failed",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-muted-foreground mt-2 mb-6",
                        children: result?.message || "Unknown error",
                      }),
                    ],
                  }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-col sm:flex-row gap-3 justify-center",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: isSuccess ? "default" : "outline",
                    className: "w-full sm:w-auto",
                    onClick: () => (window.location.href = `/account`),
                    children: isSuccess ? "View My Tickets" : "Back to Account",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "outline",
                    className: "w-full sm:w-auto",
                    onClick: () => (window.location.href = `/discover`),
                    children: "Browse Events",
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" }),
    ],
  });
}
//#endregion
export { VerifyPage as component };
