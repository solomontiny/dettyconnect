import { n as getRequest, t as createMiddleware } from "./createMiddleware-EZg47c6I.mjs";
import { n as getAuth } from "./auth-DgM2IuvO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-middleware-TFeHyW9c.js
var requireAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
	const request = getRequest();
	if (!request?.headers) return next({ context: {
		user: null,
		session: null
	} });
	const session = await (await getAuth()).api.getSession({ headers: request.headers });
	return next({ context: {
		user: session?.user ?? null,
		session: session?.session ?? null
	} });
});
//#endregion
export { requireAuth as t };
