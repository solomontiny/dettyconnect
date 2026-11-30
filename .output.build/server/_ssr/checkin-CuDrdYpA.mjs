import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-uovYLXDx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkin-CuDrdYpA.js
var $$splitComponentImporter = () => import("./checkin-CNgzj0Q2.mjs");
var getOrganizerEventsForCheckinFn = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("9631cbbd058cc4c1e829c4d071717e0a656e39e95b9eeeb10fb173875c349900"));
var Route = createFileRoute("/organizer/checkin")({
	head: () => ({ meta: [
		{ title: "Event Check-In | DETTYCONNECT" },
		{
			name: "description",
			content: "Use the DETTYCONNECT organizer check-in tools for event entry validation."
		},
		{
			property: "og:title",
			content: "Event Check-In | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Use the DETTYCONNECT organizer check-in tools for event entry validation."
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
		const session = await (await import("./auth-DgM2IuvO.mjs").then((n) => n.t).then((n) => n.t)).auth.api.getSession({ headers: context?.request?.headers || new Headers() });
		if (!session) throw { redirect: "/login" };
		const { db } = await import("./db-http-Dm812Ax9.mjs").then((n) => n.n).then((n) => n.n);
		const { sql } = await import("../_libs/@better-auth/drizzle-adapter+[...].mjs").then((n) => n.n);
		if (db) {
			if (!(await db.execute(sql`
        SELECT role FROM user_roles WHERE user_id = ${session.user.id}
      `)).rows?.some((r) => r.role === "organizer" || r.role === "admin")) throw { redirect: "/organizer/apply" };
		}
	}
});
//#endregion
export { getOrganizerEventsForCheckinFn as n, Route as t };
