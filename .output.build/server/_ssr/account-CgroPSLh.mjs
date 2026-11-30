import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-uovYLXDx.mjs";
import { t as requireAuth } from "./auth-middleware-TFeHyW9c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-CgroPSLh.js
var $$splitComponentImporter = () => import("./account-_mAlSCMx.mjs");
var getUserTicketsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("59835e6df2ee3df114933a34d1cfd2a8bad62a8f6c9459e0ecd37b460cddc0b1"));
var getUserOrdersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("097beb31a4e20d086ca628f44febd87f9e7d4f9fb50552b6ba91a6e25689ed34"));
var getUserProfileFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("f25ca4841c2d82bc15e041152eacdc8ce1643640984fa2cab8aefea822321141"));
var Route = createFileRoute("/account")({
	head: () => ({ meta: [
		{ title: "My Tickets & Account | DETTYCONNECT" },
		{
			name: "description",
			content: "Review your DETTYCONNECT account, orders, and ticket details."
		},
		{
			property: "og:title",
			content: "My Tickets & Account | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Review your DETTYCONNECT account, orders, and ticket details."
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
export { getUserTicketsFn as i, getUserOrdersFn as n, getUserProfileFn as r, Route as t };
