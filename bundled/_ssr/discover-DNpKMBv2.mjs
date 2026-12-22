import { ar as stringType, tr as objectType } from "../_libs/@better-auth/core+[...].mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-DNpKMBv2.js
var $$splitComponentImporter = () => import("./discover-CzEjg22x.mjs");
var getEvents = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(createSsrRpc("7b2905a546f8c778ef20f30efda13ab02a6aedd5a719120322513c5278b08377"));
var getCategories = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("df1963b585485b42ce7a0ce86ea62303195e9958aaf62acb68a28d280c024ba3"));
var getCities = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("64c14dc07526fe46f00bf98af0411cb915065ec6f34510c4f6f5d59c1f28ee0f"));
var Route = createFileRoute("/discover")({
  head: () => ({
    meta: [
      { title: "Discover Events in Lagos | DETTYCONNECT" },
      {
        name: "description",
        content: "Browse Lagos events by category, date, and location on DETTYCONNECT.",
      },
      {
        property: "og:title",
        content: "Discover Events in Lagos | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Browse Lagos events by category, date, and location on DETTYCONNECT.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  validateSearch: objectType({
    q: stringType().optional(),
    category: stringType().optional(),
    date_from: stringType().optional(),
    date_to: stringType().optional(),
    city: stringType().optional(),
    featured: stringType().optional(),
    page: stringType().optional(),
    limit: stringType().optional(),
  }),
});
//#endregion
export { getEvents as i, getCategories as n, getCities as r, Route as t };
