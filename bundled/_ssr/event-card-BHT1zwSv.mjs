import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-CxJ5JQvp.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { U as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { i as formatEventPrice, r as formatEventDateLine } from "./events-Ga2k0Jn8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/event-card-BHT1zwSv.js
var import_jsx_runtime = require_jsx_runtime();
function EventCard({ event, className, priority = false }) {
  const priceLabel = formatEventPrice(event.ticket_types);
  const dateLabel = formatEventDateLine(event.starts_at, event.ends_at);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
    to: "/events/$slug",
    params: { slug: event.slug },
    className: cn(
      "group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-sm",
      className,
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-secondary border border-border/70",
        children: [
          event.banner_url
            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                src: event.banner_url,
                alt: event.name,
                loading: priority ? "eager" : "lazy",
                className:
                  "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
              })
            : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "flex h-full w-full flex-col justify-between bg-foreground p-5 text-background transition-colors duration-300 group-hover:bg-foreground/95",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                    className:
                      "text-[11px] font-medium uppercase tracking-[0.14em] text-background/60",
                    children: [event.category, " · ", event.city],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "font-display text-2xl leading-[1.02] tracking-tight text-background line-clamp-3",
                    children: event.name,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-xs text-background/70",
                    children: event.venue,
                  }),
                ],
              }),
          event.is_featured &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className:
                "absolute left-3 top-3 inline-flex items-center bg-background/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-xs",
              children: "Featured",
            }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex flex-1 flex-col pt-3.5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-between gap-2 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "truncate font-medium text-foreground/80",
                children: dateLabel,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className:
                  "shrink-0 uppercase tracking-[0.1em] text-[10px] font-semibold text-muted-foreground",
                children: event.category,
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
            className:
              "mt-1.5 font-display text-[1.35rem] leading-[1.12] tracking-tight text-foreground line-clamp-2 group-hover:underline decoration-1 underline-offset-4",
            children: event.name,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
            className: "mt-1 text-sm text-muted-foreground truncate",
            children: [event.venue, ", ", event.city],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "mt-3 flex items-center justify-between border-t border-border/70 pt-2.5 text-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "font-semibold text-foreground",
                children: priceLabel,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className:
                  "inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors duration-200 group-hover:text-foreground",
                children: [
                  "Tickets",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
                    className:
                      "h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function EventCardSkeleton() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex flex-col",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "aspect-[4/3] w-full animate-pulse rounded-sm bg-secondary",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "space-y-2.5 pt-3.5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "h-3 w-28 animate-pulse rounded-xs bg-secondary",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "h-3 w-14 animate-pulse rounded-xs bg-secondary",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "h-6 w-4/5 animate-pulse rounded-xs bg-secondary",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "h-4 w-3/5 animate-pulse rounded-xs bg-secondary",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "mt-2 border-t border-border/70 pt-2.5 flex justify-between",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "h-4 w-20 animate-pulse rounded-xs bg-secondary",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "h-4 w-12 animate-pulse rounded-xs bg-secondary",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { EventCardSkeleton as n, EventCard as t };
