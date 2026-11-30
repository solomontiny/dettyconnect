import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-uovYLXDx.mjs";
import { t as requireAuth } from "./auth-middleware-TFeHyW9c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-oHNd094W.js
var $$splitComponentImporter = () => import("./organizer-xn-_ULt1.mjs");
var getOrganizerEventsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("00c01c5d09208a945f52ab23a5c73ac3b125f7bac4c36665619000d9abc4941f"));
var getOrganizerStatsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(createSsrRpc("de086eb5daf24fd9722f127c70c35f8271c54ce8017774e83ca78a8f8be5ad9f"));
var createEventFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(createSsrRpc("01e7a991eed74ff08b33f2ff81e3c0a852686bf3caf97d06016c80345a23edd4"));
var updateEventFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(createSsrRpc("b84c0af31212c08aaa891e570a1b6b4151e9b12e31d8be7a8959592fbf48751a"));
var deleteEventFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("4e11c7eeceffae11cc63d15a14e5b195aacb66b80030ecb4e293eb709e619caf"));
var Route = createFileRoute("/organizer")({
	head: () => ({ meta: [
		{ title: "Organizer Dashboard | DETTYCONNECT" },
		{
			name: "description",
			content: "Manage your DETTYCONNECT events, attendees, and organizer activity."
		},
		{
			property: "og:title",
			content: "Organizer Dashboard | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Manage your DETTYCONNECT events, attendees, and organizer activity."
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
export { getOrganizerStatsFn as a, getOrganizerEventsFn as i, createEventFn as n, updateEventFn as o, deleteEventFn as r, Route as t };
