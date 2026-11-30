import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import { p as getTicketDetails } from "./_ssr/neon-queries-DUBrz80X.mjs";
import { r as requireAuth, s as requireTicketOwnership, t as assertAuthorized } from "./_ssr/authz-nvzmHN5M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_ticketId-qzpWnHyc.js
var getTicketDetailsFn_createServerFn_handler = createServerRpc({
	id: "207fc384f8396b19fdea93bddf66f213a0cb1590d1ae7a2a76c782f6c69c1314",
	name: "getTicketDetailsFn",
	filename: "src/routes/tickets/$ticketId.tsx"
}, (opts) => getTicketDetailsFn.__executeServer(opts));
var getTicketDetailsFn = createServerFn({ method: "GET" }).validator((ticketId) => ticketId).handler(getTicketDetailsFn_createServerFn_handler, async ({ data: ticketId, context }) => {
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	const ownershipResult = await requireTicketOwnership(context, ticketId);
	assertAuthorized(ownershipResult);
	const ticket = await getTicketDetails(ticketId, context.userId);
	if (!ticket) throw new Error("Ticket not found");
	return ticket;
});
//#endregion
export { getTicketDetailsFn_createServerFn_handler };
