import { r as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import {
  a as CardTitle,
  i as CardHeader,
  n as CardContent,
  r as CardDescription,
  t as Card,
} from "./card-CXm78Qug.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { D as FileText, T as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import { n as applyOrganizer } from "./apply-BOg0i19Y.mjs";
import { t as Label } from "./label-J8Oh7PpX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-B8pwWJmA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
    className: cn(
      "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      className,
    ),
    ref,
    ...props,
  });
});
Textarea.displayName = "Textarea";
function OrganizerApplyPage() {
  const [businessName, setBusinessName] = (0, import_react.useState)("");
  const [contactEmail, setContactEmail] = (0, import_react.useState)("");
  const [phone, setPhone] = (0, import_react.useState)("");
  const [description, setDescription] = (0, import_react.useState)("");
  const [isLoading, setIsLoading] = (0, import_react.useState)(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await applyOrganizer({
        business_name: businessName,
        contact_email: contactEmail,
        phone,
        description,
      });
      toast.success("Application submitted! We'll review it within 24-48 hours.");
      window.location.href = "/organizer";
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Application failed");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "min-h-screen bg-gradient-to-b from-background to-muted px-4 py-12",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "max-w-2xl mx-auto",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "text-center mb-8",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                to: "/",
                className:
                  "inline-flex items-center gap-2 font-display font-bold text-2xl text-foreground mb-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-primary",
                    children: "DETTY",
                  }),
                  "CONNECT",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "font-display text-3xl font-bold",
                children: "Become an Organizer",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-muted-foreground mt-2",
                children: "Start selling tickets for your events on DETTYCONNECT",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
                    children: "Organizer Application",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
                    children: "Fill in your business details to get started",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                  onSubmit: handleSubmit,
                  className: "space-y-6",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                          htmlFor: "business_name",
                          children: "Business/Organization Name",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                          id: "business_name",
                          value: businessName,
                          onChange: (e) => setBusinessName(e.target.value),
                          placeholder: "e.g., Lagos Events Co.",
                          required: true,
                          disabled: isLoading,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                          htmlFor: "contact_email",
                          children: "Contact Email",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                          id: "contact_email",
                          type: "email",
                          value: contactEmail,
                          onChange: (e) => setContactEmail(e.target.value),
                          placeholder: "events@yourbusiness.com",
                          required: true,
                          disabled: isLoading,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                          htmlFor: "phone",
                          children: "Phone Number",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                          id: "phone",
                          value: phone,
                          onChange: (e) => setPhone(e.target.value),
                          placeholder: "+234 801 234 5678",
                          disabled: isLoading,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                          htmlFor: "description",
                          children: "About Your Business",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
                          id: "description",
                          value: description,
                          onChange: (e) => setDescription(e.target.value),
                          placeholder:
                            "Tell us about your organization, the types of events you host, and your experience...",
                          className: "min-h-[120px]",
                          required: true,
                          disabled: isLoading,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "p-4 bg-muted/50 rounded-lg",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-start gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
                            className: "h-5 w-5 text-primary mt-0.5 flex-shrink-0",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "text-sm text-muted-foreground",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "font-medium mb-1",
                                children: "What happens next?",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                                className: "list-disc list-inside space-y-1",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                                    children: "Our team reviews your application (24-48 hours)",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                                    children: "You'll receive an email with the decision",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                                    children:
                                      "Once approved, you can create events and sell tickets",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                                    children: "Access the organizer dashboard to manage everything",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                      type: "submit",
                      className: "w-full",
                      size: "lg",
                      disabled: isLoading,
                      children: isLoading
                        ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            import_jsx_runtime.Fragment,
                            {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                  className: "mr-2 h-4 w-4 animate-spin",
                                }),
                                "Submitting...",
                              ],
                            },
                          )
                        : "Submit Application",
                    }),
                  ],
                }),
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "mt-6 text-center",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
              className: "text-sm text-muted-foreground",
              children: [
                "Already applied?",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/organizer",
                  className: "text-primary hover:underline",
                  children: "Check status",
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
export { OrganizerApplyPage as component };
