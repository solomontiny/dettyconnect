import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-uovYLXDx.mjs";
import { t as requireAuth } from "./auth-middleware-TFeHyW9c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CTcqwT18.js
var $$splitComponentImporter = () => import("./admin-BTNgH495.mjs");
var getAdminStatsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("ab03d84bb206615cf304ce64f23c69b3c1c86516faa14a900582f58bdd28c51e"));
var getAdminUsersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(createSsrRpc("0b66e90b5315068e4cbb329b017285fa8bffe75b2a2487fcc6bd9cf5112b0b4c"));
var getAdminEventsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(createSsrRpc("02310d07863602f4e54f351d26821d5f3520d669efabd343982b9ab5e7958c85"));
var getAdminOrdersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(createSsrRpc("48cb3963597c3146d3d7e962f39b0b88e90608388eeabf7f051a7f62f813a394"));
var updateUserRoleFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(createSsrRpc("cb26bd5d99dbf1a9c28c0c63877c9c8d38c2faa36da6d5a2067ab4b3be0fb4ad"));
var updateEventStatusFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(createSsrRpc("36305e6efcf026e09b3832c31b0c89131da4b3c14e40f05eebc4bafeadc461bb"));
var Route = createFileRoute("/admin")({
	head: () => ({ meta: [
		{ title: "Admin Overview | DETTYCONNECT" },
		{
			name: "description",
			content: "Review DETTYCONNECT platform activity and administration tools."
		},
		{
			property: "og:title",
			content: "Admin Overview | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Review DETTYCONNECT platform activity and administration tools."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { getAdminUsersFn as a, getAdminStatsFn as i, getAdminEventsFn as n, updateEventStatusFn as o, getAdminOrdersFn as r, updateUserRoleFn as s, Route as t };
