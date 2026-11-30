import { _ as lazyRouteComponent, v as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-uovYLXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_orderId-Cne25axX.js
var $$splitComponentImporter = () => import("./_orderId-CjDIEdcE.mjs");
var getOrderForCheckoutFn = createServerFn({ method: "GET" }).validator((orderId) => orderId).handler(createSsrRpc("271f8c0fc08271e31bbb96113a800646e055ce0c4e6108e258bc255df642791f"));
var initializePaystackPaymentFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("6c64ce7d58b7c28574dd52c4a21dc9b573e7985b508c8d03540f6dc612950270"));
var Route = createFileRoute("/checkout/$orderId")({
	head: () => ({ meta: [
		{ title: "Ticket Checkout | DETTYCONNECT" },
		{
			name: "description",
			content: "Review your event order and continue through the DETTYCONNECT checkout flow."
		},
		{
			property: "og:title",
			content: "Ticket Checkout | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Review your event order and continue through the DETTYCONNECT checkout flow."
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
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	beforeLoad: async ({ context }) => {
		if (!await (await import("./_ssr/auth-DgM2IuvO.mjs").then((n) => n.t).then((n) => n.t)).auth.api.getSession({ headers: context?.request?.headers || new Headers() })) throw { redirect: "/login" };
	}
});
//#endregion
export { getOrderForCheckoutFn as n, initializePaystackPaymentFn as r, Route as t };
