import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { t as applyOrganizer } from "./neon-queries-DUBrz80X.mjs";
import { r as requireAuth, t as assertAuthorized } from "./authz-BQLHp6KQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-Cx2ofOkS.js
var applyOrganizerFn_createServerFn_handler = createServerRpc({
	id: "aa0e8146bcafe6a43b00670c6458f6ee0e38dafd586ef74c0d537de28a000a17",
	name: "applyOrganizerFn",
	filename: "src/routes/organizer/apply.tsx"
}, (opts) => applyOrganizerFn.__executeServer(opts));
var applyOrganizerFn = createServerFn({ method: "POST" }).validator((data) => data).handler(applyOrganizerFn_createServerFn_handler, async ({ data, context }) => {
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	return applyOrganizer(context.userId, data);
});
//#endregion
export { applyOrganizerFn_createServerFn_handler };
