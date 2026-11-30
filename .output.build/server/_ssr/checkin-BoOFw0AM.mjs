import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { d as getOrganizerEventsForCheckin } from "./neon-queries-DUBrz80X.mjs";
import { a as requireOrganizer, t as assertAuthorized } from "./authz-nvzmHN5M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkin-BoOFw0AM.js
var getOrganizerEventsForCheckinFn_createServerFn_handler = createServerRpc({
	id: "9631cbbd058cc4c1e829c4d071717e0a656e39e95b9eeeb10fb173875c349900",
	name: "getOrganizerEventsForCheckinFn",
	filename: "src/routes/organizer/checkin.tsx"
}, (opts) => getOrganizerEventsForCheckinFn.__executeServer(opts));
var getOrganizerEventsForCheckinFn = createServerFn({ method: "GET" }).validator((_) => {}).handler(getOrganizerEventsForCheckinFn_createServerFn_handler, async ({ context }) => {
	const authResult = await requireOrganizer(context);
	assertAuthorized(authResult);
	return getOrganizerEventsForCheckin(context.userId);
});
//#endregion
export { getOrganizerEventsForCheckinFn_createServerFn_handler };
