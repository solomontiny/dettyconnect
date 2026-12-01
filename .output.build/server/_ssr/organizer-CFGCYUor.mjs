import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { f as getOrganizerStats, n as createEvent, r as deleteEvent, u as getOrganizerEvents, v as updateEvent } from "./neon-queries-DUBrz80X.mjs";
import { t as getRequest } from "./request-response-B7GxCXoC.mjs";
import { n as getAuth } from "./auth-xSlx0h3c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-CFGCYUor.js
async function getOrganizerUserId() {
	const request = getRequest();
	if (!request?.headers) return null;
	const session = await (await getAuth(request)).api.getSession({ headers: request.headers });
	if (!session?.user) return null;
	if (db) try {
		if (!((await db.execute(sql`
        SELECT role FROM user_roles WHERE user_id = ${session.user.id}
      `)).rows?.some((r) => r["role"] === "organizer") ?? false)) return null;
	} catch {
		return null;
	}
	return session.user.id;
}
var getOrganizerEventsFn_createServerFn_handler = createServerRpc({
	id: "00c01c5d09208a945f52ab23a5c73ac3b125f7bac4c36665619000d9abc4941f",
	name: "getOrganizerEventsFn",
	filename: "src/routes/organizer.tsx"
}, (opts) => getOrganizerEventsFn.__executeServer(opts));
var getOrganizerEventsFn = createServerFn({ method: "GET" }).validator((_) => {}).handler(getOrganizerEventsFn_createServerFn_handler, async () => {
	const userId = await getOrganizerUserId();
	if (!userId) return [];
	return getOrganizerEvents(userId);
});
var getOrganizerStatsFn_createServerFn_handler = createServerRpc({
	id: "de086eb5daf24fd9722f127c70c35f8271c54ce8017774e83ca78a8f8be5ad9f",
	name: "getOrganizerStatsFn",
	filename: "src/routes/organizer.tsx"
}, (opts) => getOrganizerStatsFn.__executeServer(opts));
var getOrganizerStatsFn = createServerFn({ method: "GET" }).validator((_) => {}).handler(getOrganizerStatsFn_createServerFn_handler, async () => {
	const userId = await getOrganizerUserId();
	if (!userId) return {
		totalEvents: 0,
		publishedEvents: 0,
		totalTickets: 0,
		totalRevenue: 0
	};
	return getOrganizerStats(userId);
});
var createEventFn_createServerFn_handler = createServerRpc({
	id: "01e7a991eed74ff08b33f2ff81e3c0a852686bf3caf97d06016c80345a23edd4",
	name: "createEventFn",
	filename: "src/routes/organizer.tsx"
}, (opts) => createEventFn.__executeServer(opts));
var createEventFn = createServerFn({ method: "POST" }).validator((data) => data).handler(createEventFn_createServerFn_handler, async ({ data }) => {
	const userId = await getOrganizerUserId();
	if (!userId) throw new Error("Organizer access required");
	data["name"].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "" + Date.now().toString(36);
	return createEvent(userId, {
		name: data["name"],
		description: data["description"],
		category: data["category"],
		starts_at: data["starts_at"],
		ends_at: data["ends_at"],
		venue: data["venue"],
		address: data["address"],
		city: data["city"]
	});
});
var updateEventFn_createServerFn_handler = createServerRpc({
	id: "b84c0af31212c08aaa891e570a1b6b4151e9b12e31d8be7a8959592fbf48751a",
	name: "updateEventFn",
	filename: "src/routes/organizer.tsx"
}, (opts) => updateEventFn.__executeServer(opts));
var updateEventFn = createServerFn({ method: "POST" }).validator((data) => data).handler(updateEventFn_createServerFn_handler, async ({ data }) => {
	const userId = await getOrganizerUserId();
	if (!userId) throw new Error("Organizer access required");
	const { id, ...updates } = data;
	return updateEvent(userId, id, updates);
});
var deleteEventFn_createServerFn_handler = createServerRpc({
	id: "4e11c7eeceffae11cc63d15a14e5b195aacb66b80030ecb4e293eb709e619caf",
	name: "deleteEventFn",
	filename: "src/routes/organizer.tsx"
}, (opts) => deleteEventFn.__executeServer(opts));
var deleteEventFn = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteEventFn_createServerFn_handler, async ({ data }) => {
	const userId = await getOrganizerUserId();
	if (!userId) throw new Error("Organizer access required");
	if (db) {
		const event = await db.execute(sql`
        SELECT organizer_id FROM events WHERE id = ${data.id}
      `);
		const organizer = await db.execute(sql`
        SELECT user_id FROM organizers WHERE id = ${event.rows[0]["organizer_id"]}
      `);
		const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : void 0;
		if (!organizer.rows[0] || organizerUserId !== userId) throw new Error("Not organizer of this event");
	}
	return deleteEvent(userId, data.id);
});
//#endregion
export { createEventFn_createServerFn_handler, deleteEventFn_createServerFn_handler, getOrganizerEventsFn_createServerFn_handler, getOrganizerStatsFn_createServerFn_handler, updateEventFn_createServerFn_handler };
