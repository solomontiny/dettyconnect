import { r as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-S9c43_wp.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Toaster$1 } from "./sonner-DoFKumIW.mjs";
import { t as Separator } from "./separator-BVbJxk9W.mjs";
import {
  O as Eye,
  T as LoaderCircle,
  k as EyeOff,
  r as User,
  w as Lock,
  x as Mail,
} from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DViUR5La.mjs";
import { t as Label } from "./label-J8Oh7PpX.mjs";
import { t as BrandLogo } from "./navigation-CGfOWfrB.mjs";
import { n as signUp } from "./signup-r_ZkNSgL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-Czbx6vTF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignupPage() {
  const [email, setEmail] = (0, import_react.useState)("");
  const [password, setPassword] = (0, import_react.useState)("");
  const [fullName, setFullName] = (0, import_react.useState)("");
  const [showPassword, setShowPassword] = (0, import_react.useState)(false);
  const [isLoading, setIsLoading] = (0, import_react.useState)(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signUp({
        email,
        password,
        fullName,
      });
      toast.success("Account created! Please check your email to verify.");
      window.location.href = "/login";
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign up failed");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "min-h-[calc(100vh-11rem)] bg-background py-12 md:py-16 flex items-center",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "dc-container",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mx-auto w-full max-w-[420px] dc-animate-in",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mb-8",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/",
                  className: "inline-flex items-center mb-6",
                  "aria-label": "DETTYCONNECT Home",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
                    className: "h-8",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
                  children: "Get Started",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                  className:
                    "mt-1.5 font-display text-4xl font-extrabold tracking-tight text-foreground",
                  children: "Create your account",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-2 text-sm text-muted-foreground",
                  children:
                    "Join DETTYCONNECT to book Lagos events and keep your QR tickets in one place.",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "rounded-sm border border-border bg-background p-6 sm:p-8",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                onSubmit: handleSubmit,
                className: "space-y-5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                        htmlFor: "fullName",
                        className: "text-xs font-semibold uppercase tracking-[0.08em]",
                        children: "Full Name",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
                            className:
                              "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                            "aria-hidden": "true",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "fullName",
                            type: "text",
                            placeholder: "Adaobi Okafor",
                            value: fullName,
                            onChange: (e) => setFullName(e.target.value),
                            className: "h-11 pl-10 bg-background",
                            required: true,
                            disabled: isLoading,
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                        htmlFor: "email",
                        className: "text-xs font-semibold uppercase tracking-[0.08em]",
                        children: "Email",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                            className:
                              "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                            "aria-hidden": "true",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "email",
                            type: "email",
                            placeholder: "you@example.com",
                            value: email,
                            onChange: (e) => setEmail(e.target.value),
                            className: "h-11 pl-10 bg-background",
                            required: true,
                            disabled: isLoading,
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                        htmlFor: "password",
                        className: "text-xs font-semibold uppercase tracking-[0.08em]",
                        children: "Password",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
                            className:
                              "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                            "aria-hidden": "true",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            id: "password",
                            type: showPassword ? "text" : "password",
                            placeholder: "Minimum 8 characters",
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            className: "h-11 pl-10 pr-10 bg-background",
                            required: true,
                            minLength: 8,
                            disabled: isLoading,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: () => setShowPassword(!showPassword),
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors",
                            "aria-label": showPassword ? "Hide password" : "Show password",
                            children: showPassword
                              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
                                  className: "h-4 w-4",
                                })
                              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
                                  className: "h-4 w-4",
                                }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    type: "submit",
                    className: "h-11 w-full rounded-sm font-semibold",
                    disabled: isLoading,
                    children: isLoading
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                              className: "mr-2 h-4 w-4 animate-spin",
                              "aria-hidden": "true",
                            }),
                            "Creating account...",
                          ],
                        })
                      : "Create account",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "relative py-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "absolute inset-0 flex items-center",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "relative flex justify-center text-[11px] uppercase tracking-[0.12em]",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "bg-background px-3 text-muted-foreground",
                          children: "Or continue with",
                        }),
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                    type: "button",
                    variant: "outline",
                    className: "h-11 w-full gap-2 rounded-sm font-medium",
                    onClick: () => {
                      window.location.href = `/auth/callback?provider=google`;
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
                        className: "h-4 w-4",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            fill: "#4285F4",
                            d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            fill: "#34A853",
                            d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            fill: "#FBBC05",
                            d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                            fill: "#EA4335",
                            d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                          }),
                        ],
                      }),
                      "Continue with Google",
                    ],
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
              className: "mt-6 text-center text-sm text-muted-foreground",
              children: [
                "Already have an account?",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/login",
                  className: "font-semibold text-foreground hover:underline underline-offset-4",
                  children: "Sign in",
                }),
              ],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" }),
    ],
  });
}
//#endregion
export { SignupPage as component };
