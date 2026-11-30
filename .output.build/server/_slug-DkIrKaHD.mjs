import { or as object } from "./_libs/@better-auth/core+[...].mjs";
import { _ as lazyRouteComponent, v as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-uovYLXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DkIrKaHD.js
var $$splitComponentImporter = () => import("./_slug-BUiu-fbA.mjs");
var getEventBySlug = createServerFn({ method: "POST" }).validator((slug) => slug).handler(createSsrRpc("451cab79e914298e97cfa4f4bd91be2811dcd387643fdcbe1967ef032be0dbd0"));
var createOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("bce60ed6286d96fa379bdb2df8e1688cb94296eb44048fb5cfaf6c2e3936d9ae"));
var Route = createFileRoute("/events/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: object({})
});
//#endregion
export { createOrder as n, getEventBySlug as r, Route as t };
