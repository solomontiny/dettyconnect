import { _ as lazyRouteComponent, v as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-uovYLXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_ticketId-DXdTEV6r.js
var $$splitComponentImporter = () => import("./_ticketId-CopMd4Xa.mjs");
var getTicketDetailsFn = createServerFn({ method: "GET" }).validator((ticketId) => ticketId).handler(createSsrRpc("207fc384f8396b19fdea93bddf66f213a0cb1590d1ae7a2a76c782f6c69c1314"));
var Route = createFileRoute("/tickets/$ticketId")({
	head: () => ({ meta: [
		{ title: "Ticket Details | DETTYCONNECT" },
		{
			name: "description",
			content: "View your DETTYCONNECT event ticket and its current status."
		},
		{
			property: "og:title",
			content: "Ticket Details | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "View your DETTYCONNECT event ticket and its current status."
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
export { getTicketDetailsFn as n, Route as t };
