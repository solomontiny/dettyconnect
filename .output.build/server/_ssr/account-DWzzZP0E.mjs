import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { g as getUserTickets, h as getUserProfile, m as getUserOrders } from "./neon-queries-DUBrz80X.mjs";
import { n as getUserRoles } from "./authz-nvzmHN5M.mjs";
import { t as requireAuth } from "./auth-middleware-TFeHyW9c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-DWzzZP0E.js
var getUserTicketsFn_createServerFn_handler = createServerRpc({
	id: "59835e6df2ee3df114933a34d1cfd2a8bad62a8f6c9459e0ecd37b460cddc0b1",
	name: "getUserTicketsFn",
	filename: "src/routes/account.tsx"
}, (opts) => getUserTicketsFn.__executeServer(opts));
var getUserTicketsFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(getUserTicketsFn_createServerFn_handler, async ({ context }) => {
	if (!context.user?.id) return [];
	return getUserTickets(context.user.id);
});
var getUserOrdersFn_createServerFn_handler = createServerRpc({
	id: "097beb31a4e20d086ca628f44febd87f9e7d4f9fb50552b6ba91a6e25689ed34",
	name: "getUserOrdersFn",
	filename: "src/routes/account.tsx"
}, (opts) => getUserOrdersFn.__executeServer(opts));
var getUserOrdersFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(getUserOrdersFn_createServerFn_handler, async ({ context }) => {
	if (!context.user?.id) return [];
	return getUserOrders(context.user.id);
});
var getUserProfileFn_createServerFn_handler = createServerRpc({
	id: "f25ca4841c2d82bc15e041152eacdc8ce1643640984fa2cab8aefea822321141",
	name: "getUserProfileFn",
	filename: "src/routes/account.tsx"
}, (opts) => getUserProfileFn.__executeServer(opts));
var getUserProfileFn = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((_) => {}).handler(getUserProfileFn_createServerFn_handler, async ({ context }) => {
	if (!context.user?.id) return {
		profile: null,
		roles: [],
		email: void 0
	};
	const profile = await getUserProfile(context.user.id);
	const rolesResult = await getUserRoles({
		userId: context.user.id,
		session: !!context.session,
		organizationId: null
	});
	context.session;
	const email = context.user?.email ?? profile?.email;
	return {
		profile,
		roles: rolesResult.roles ?? [],
		email: email || profile?.email
	};
});
//#endregion
export { getUserOrdersFn_createServerFn_handler, getUserProfileFn_createServerFn_handler, getUserTicketsFn_createServerFn_handler };
