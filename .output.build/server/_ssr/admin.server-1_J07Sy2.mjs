import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { a as getAdminOrders, b as updateUserRole, i as getAdminEvents, o as getAdminStats, s as getAdminUsers, y as updateEventStatus } from "./neon-queries-DUBrz80X.mjs";
import { t as getRequest } from "./request-response-B7GxCXoC.mjs";
import { n as getAuth } from "./auth-xSlx0h3c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.server-1_J07Sy2.js
async function getAdminUserId() {
	const request = getRequest();
	if (!request?.headers) return null;
	const session = await (await getAuth(request)).api.getSession({ headers: request.headers });
	if (!session?.user) return null;
	if (db) try {
		if (!((await db.execute(sql`
        SELECT role FROM user_roles WHERE user_id = ${session.user.id}
      `)).rows?.some((r) => r["role"] === "admin") ?? false)) return null;
	} catch {
		return null;
	}
	return session.user.id;
}
var getAdminStatsFn_createServerFn_handler = createServerRpc({
	id: "5b79634ef1e28a5802479cc1533c480f3072b60bf84fc1671d2658cb8f665241",
	name: "getAdminStatsFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => getAdminStatsFn.__executeServer(opts));
var getAdminStatsFn = createServerFn({ method: "GET" }).validator((_) => {}).handler(getAdminStatsFn_createServerFn_handler, async () => {
	if (!await getAdminUserId()) return {
		totalUsers: 0,
		totalEvents: 0,
		totalOrders: 0,
		totalRevenue: 0
	};
	return getAdminStats();
});
var getAdminUsersFn_createServerFn_handler = createServerRpc({
	id: "a1abea8dcbb6dca1cf9abe6ec85d7b05473d02687187d86cc81ff72304b92038",
	name: "getAdminUsersFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => getAdminUsersFn.__executeServer(opts));
var getAdminUsersFn = createServerFn({ method: "GET" }).validator((search) => search).handler(getAdminUsersFn_createServerFn_handler, async ({ data: search }) => {
	if (!await getAdminUserId()) return {
		users: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminUsers(search);
});
var getAdminEventsFn_createServerFn_handler = createServerRpc({
	id: "d34b676eec792d7b2779e11b99872f060672134f97962ca338b0a86b9e00ae6e",
	name: "getAdminEventsFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => getAdminEventsFn.__executeServer(opts));
var getAdminEventsFn = createServerFn({ method: "GET" }).validator((search) => search).handler(getAdminEventsFn_createServerFn_handler, async ({ data: search }) => {
	if (!await getAdminUserId()) return {
		events: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminEvents(search);
});
var getAdminOrdersFn_createServerFn_handler = createServerRpc({
	id: "c46c22de80e0b70bbad52e5315e76008b65c6a1765a5f7a705240593db6e2266",
	name: "getAdminOrdersFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => getAdminOrdersFn.__executeServer(opts));
var getAdminOrdersFn = createServerFn({ method: "GET" }).validator((search) => search).handler(getAdminOrdersFn_createServerFn_handler, async ({ data: search }) => {
	if (!await getAdminUserId()) return {
		orders: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminOrders(search);
});
var updateUserRoleFn_createServerFn_handler = createServerRpc({
	id: "d953176098eaab5ae6569a2585b346cc0880a18083c8228920eacb4e099a1b1e",
	name: "updateUserRoleFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => updateUserRoleFn.__executeServer(opts));
var updateUserRoleFn = createServerFn({ method: "POST" }).validator((data) => data).handler(updateUserRoleFn_createServerFn_handler, async ({ data }) => {
	if (!await getAdminUserId()) throw new Error("Admin access required");
	return updateUserRole(data.userId, data.role, data.action);
});
var updateEventStatusFn_createServerFn_handler = createServerRpc({
	id: "3f51ddcc2254be76781ad9d6c8a9c421571c9fcfd239451f99e929cd01c63b4c",
	name: "updateEventStatusFn",
	filename: "src/routes/admin.server.ts"
}, (opts) => updateEventStatusFn.__executeServer(opts));
var updateEventStatusFn = createServerFn({ method: "POST" }).validator((data) => data).handler(updateEventStatusFn_createServerFn_handler, async ({ data }) => {
	if (!await getAdminUserId()) throw new Error("Admin access required");
	return updateEventStatus(data.eventId, data.status);
});
//#endregion
export { getAdminEventsFn_createServerFn_handler, getAdminOrdersFn_createServerFn_handler, getAdminStatsFn_createServerFn_handler, getAdminUsersFn_createServerFn_handler, updateEventStatusFn_createServerFn_handler, updateUserRoleFn_createServerFn_handler };
