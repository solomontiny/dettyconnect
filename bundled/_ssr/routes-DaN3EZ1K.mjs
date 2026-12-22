import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DaN3EZ1K.js
var $$splitComponentImporter = () => import("./routes-BgioD2AL.mjs");
var getFeaturedEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("8c7a30145d6da1382f535993aca1625d31e0a4e9b9657bb300868901e0ff41f1"));
var getUpcomingEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("e7d56f4647bf6d00018325ae10f3cacc498f3f1bc2a37d25c2ce19ecdcca6614"));
var getCategories = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("28ebaeefda47b7ddb4dac102cc2fc536e6092f2a91ca521f2c59329d90d3032f"));
var Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DETTYCONNECT | Lagos Events & Experiences" },
      {
        name: "description",
        content: "Find concerts, festivals, parties, and experiences in Lagos with DETTYCONNECT.",
      },
      {
        property: "og:title",
        content: "DETTYCONNECT | Lagos Events & Experiences",
      },
      {
        property: "og:description",
        content: "Find concerts, festivals, parties, and experiences in Lagos with DETTYCONNECT.",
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
export { getUpcomingEvents as i, getCategories as n, getFeaturedEvents as r, Route as t };
