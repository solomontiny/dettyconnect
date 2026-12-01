import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-Bo2h_nEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply--MXxVLyW.js
var $$splitComponentImporter = () => import("./apply-DbFc0guQ.mjs");
var applyOrganizerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("aa0e8146bcafe6a43b00670c6458f6ee0e38dafd586ef74c0d537de28a000a17"));
var Route = createFileRoute("/organizer/apply")({
	head: () => ({ meta: [
		{ title: "Become an Organizer | DETTYCONNECT" },
		{
			name: "description",
			content: "Apply to host and manage events with DETTYCONNECT."
		},
		{
			property: "og:title",
			content: "Become an Organizer | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Apply to host and manage events with DETTYCONNECT."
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
		if (!await (await import("./auth-xSlx0h3c.mjs").then((n) => n.t)).auth.api.getSession({ headers: context?.request?.headers || new Headers() })) throw { redirect: "/login" };
	}
});
//#endregion
export { applyOrganizerFn as n, Route as t };
