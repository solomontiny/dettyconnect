import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CG9lTSgN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D-CBAKt8.js
var $$splitComponentImporter = () => import("./routes-DH_v4Bp8.mjs");
var getFeaturedEvents = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("8c7a30145d6da1382f535993aca1625d31e0a4e9b9657bb300868901e0ff41f1"));
var getUpcomingEvents = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("e7d56f4647bf6d00018325ae10f3cacc498f3f1bc2a37d25c2ce19ecdcca6614"));
var getCategories = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("28ebaeefda47b7ddb4dac102cc2fc536e6092f2a91ca521f2c59329d90d3032f"));
var Route = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
export { getUpcomingEvents as i, getCategories as n, getFeaturedEvents as r, Route as t };
