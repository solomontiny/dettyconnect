import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-Ckmm_9mU.js
var $$splitComponentImporter = () => import("./verify-D3IHvAlA.mjs");
var verifyPaystackPayment = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("7be3c7174d6188c37d70b5cb8739d034d795a8563909ff5b6d3c7df6d14156a7"));
var Route = createFileRoute("/checkout/$orderId/verify")({
  head: () => ({
    meta: [
      { title: "Payment Status | DETTYCONNECT" },
      {
        name: "description",
        content: "Check the result of your DETTYCONNECT event order payment.",
      },
      {
        property: "og:title",
        content: "Payment Status | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Check the result of your DETTYCONNECT event order payment.",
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
});
//#endregion
export { verifyPaystackPayment as n, Route as t };
