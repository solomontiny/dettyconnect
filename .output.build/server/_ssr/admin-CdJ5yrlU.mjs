import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { a as getAdminOrders, b as updateUserRole, i as getAdminEvents, o as getAdminStats, s as getAdminUsers, y as updateEventStatus } from "./neon-queries-DUBrz80X.mjs";
import { t as requireAuth } from "./auth-middleware-TFeHyW9c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CdJ5yrlU.js
var getAdminStatsFn_createServerFn_handler = createServerRpc({
	id: "ab03d84bb206615cf304ce64f23c69b3c1c86516faa14a900582f58bdd28c51e",
	name: "getAdminStatsFn",
	filename: "src/routes/admin.tsx"
}, (opts) => getAdminStatsFn.__executeServer(opts));
var getAdminStatsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(getAdminStatsFn_createServerFn_handler, async ({ context }) => {
	if (!context.user?.id) return {
		totalUsers: 0,
		totalEvents: 0,
		totalOrders: 0,
		totalRevenue: 0
	};
	return getAdminStats();
});
var getAdminUsersFn_createServerFn_handler = createServerRpc({
	id: "0b66e90b5315068e4cbb329b017285fa8bffe75b2a2487fcc6bd9cf5112b0b4c",
	name: "getAdminUsersFn",
	filename: "src/routes/admin.tsx"
}, (opts) => getAdminUsersFn.__executeServer(opts));
var getAdminUsersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(getAdminUsersFn_createServerFn_handler, async ({ data: search, context }) => {
	if (!context.user?.id) return {
		users: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminUsers(search);
});
var getAdminEventsFn_createServerFn_handler = createServerRpc({
	id: "02310d07863602f4e54f351d26821d5f3520d669efabd343982b9ab5e7958c85",
	name: "getAdminEventsFn",
	filename: "src/routes/admin.tsx"
}, (opts) => getAdminEventsFn.__executeServer(opts));
var getAdminEventsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(getAdminEventsFn_createServerFn_handler, async ({ data: search, context }) => {
	if (!context.user?.id) return {
		events: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminEvents(search);
});
var getAdminOrdersFn_createServerFn_handler = createServerRpc({
	id: "48cb3963597c3146d3d7e962f39b0b88e90608388eeabf7f051a7f62f813a394",
	name: "getAdminOrdersFn",
	filename: "src/routes/admin.tsx"
}, (opts) => getAdminOrdersFn.__executeServer(opts));
var getAdminOrdersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((search) => search).handler(getAdminOrdersFn_createServerFn_handler, async ({ data: search, context }) => {
	if (!context.user?.id) return {
		orders: [],
		totalCount: 0,
		page: 1,
		totalPages: 0
	};
	return getAdminOrders(search);
});
var updateUserRoleFn_createServerFn_handler = createServerRpc({
	id: "cb26bd5d99dbf1a9c28c0c63877c9c8d38c2faa36da6d5a2067ab4b3be0fb4ad",
	name: "updateUserRoleFn",
	filename: "src/routes/admin.tsx"
}, (opts) => updateUserRoleFn.__executeServer(opts));
var updateUserRoleFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(updateUserRoleFn_createServerFn_handler, async ({ data, context }) => {
	if (!context.user?.id) throw new Error("Authentication required");
	return updateUserRole(data.userId, data.role, data.action);
});
var updateEventStatusFn_createServerFn_handler = createServerRpc({
	id: "36305e6efcf026e09b3832c31b0c89131da4b3c14e40f05eebc4bafeadc461bb",
	name: "updateEventStatusFn",
	filename: "src/routes/admin.tsx"
}, (opts) => updateEventStatusFn.__executeServer(opts));
var updateEventStatusFn = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => data).handler(updateEventStatusFn_createServerFn_handler, async ({ data, context }) => {
	if (!context.user?.id) throw new Error("Authentication required");
	return updateEventStatus(data.eventId, data.status);
});
//#endregion
export { getAdminEventsFn_createServerFn_handler, getAdminOrdersFn_createServerFn_handler, getAdminStatsFn_createServerFn_handler, getAdminUsersFn_createServerFn_handler, updateEventStatusFn_createServerFn_handler, updateUserRoleFn_createServerFn_handler };
