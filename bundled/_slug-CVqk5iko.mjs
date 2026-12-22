import { tr as objectType } from "./_libs/@better-auth/core+[...].mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CVqk5iko.js
var $$splitComponentImporter = () => import("./_slug-CHzVj5i2.mjs");
var getEventBySlug = createServerFn({ method: "GET" })
  .validator((slug) => slug)
  .handler(createSsrRpc("451cab79e914298e97cfa4f4bd91be2811dcd387643fdcbe1967ef032be0dbd0"));
var createOrder = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("bce60ed6286d96fa379bdb2df8e1688cb94296eb44048fb5cfaf6c2e3936d9ae"));
var Route = createFileRoute("/events/$slug")({
  head: () => ({
    meta: [
      { title: "Event Details | DETTYCONNECT" },
      {
        name: "description",
        content: "Explore event details, venue information, and ticket options on DETTYCONNECT.",
      },
      {
        property: "og:title",
        content: "Event Details | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Explore event details, venue information, and ticket options on DETTYCONNECT.",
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
  validateSearch: objectType({}),
});
//#endregion
export { createOrder as n, getEventBySlug as r, Route as t };
