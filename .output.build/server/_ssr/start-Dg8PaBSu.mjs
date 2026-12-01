import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { t as getRequest } from "./request-response-B7GxCXoC.mjs";
import { n as getAuth } from "./auth-xSlx0h3c.mjs";
import { n as createMiddleware, t as createCsrfMiddleware } from "./createCsrfMiddleware-B2To0gPJ.mjs";
import { t as renderErrorPage } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/start-Dg8PaBSu.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
	for (let i = 0, len = serializationAdapters.length; i < len; i++) {
		const current = serializationAdapters[i];
		if (!deduped.has(current)) {
			deduped.add(current);
			if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
		}
	}
}
var createStart = (getOptions) => {
	return {
		getOptions: async () => {
			const options = await getOptions();
			if (options.serializationAdapters) {
				const deduped = /* @__PURE__ */ new Set();
				dedupeSerializationAdapters(deduped, options.serializationAdapters);
				options.serializationAdapters = Array.from(deduped);
			}
			return options;
		},
		createMiddleware
	};
};
var attachAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const baseUrl = typeof window !== "undefined" ? `${window.location.origin}/api/auth/get-session` : "/api/auth/get-session";
	const response = await fetch(baseUrl, {
		credentials: "include",
		headers: { Accept: "application/json" }
	});
	const session = response.ok ? await response.json() : null;
	return next({ headers: session?.session ? { Authorization: `Bearer ${session.session.token}` } : {} });
});
async function getAuthAndSession(request) {
	const auth = await getAuth(request);
	return {
		auth,
		session: await auth.api.getSession({ headers: request.headers })
	};
}
var requireAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
	return next({ context: {
		user: null,
		session: null
	} });
}).server(async ({ next }) => {
	const request = getRequest();
	if (!request?.headers) return next({ context: {
		user: null,
		session: null
	} });
	const { session } = await getAuthAndSession(request);
	return next({ context: {
		user: session?.user ?? null,
		session: session?.session ?? null
	} });
});
createMiddleware({ type: "function" }).client(async ({ next }) => {
	return next({ context: {
		user: null,
		session: null,
		isAdmin: false
	} });
}).server(async ({ next }) => {
	const request = getRequest();
	if (!request?.headers) return next({ context: {
		user: null,
		session: null,
		isAdmin: false
	} });
	const { session } = await getAuthAndSession(request);
	if (!session?.user) return next({ context: {
		user: null,
		session: null,
		isAdmin: false
	} });
	let isAdmin = false;
	if (db) try {
		isAdmin = (await db.execute(sql`
          SELECT role FROM user_roles WHERE user_id = ${session.user.id}
        `)).rows?.some((r) => r["role"] === "admin") ?? false;
	} catch {
		isAdmin = false;
	}
	return next({ context: {
		user: session.user,
		session: session.session,
		isAdmin
	} });
});
createMiddleware({ type: "function" }).client(async ({ next }) => {
	return next({ context: {
		user: null,
		session: null,
		isOrganizer: false
	} });
}).server(async ({ next }) => {
	const request = getRequest();
	if (!request?.headers) return next({ context: {
		user: null,
		session: null,
		isOrganizer: false
	} });
	const { session } = await getAuthAndSession(request);
	if (!session?.user) return next({ context: {
		user: null,
		session: null,
		isOrganizer: false
	} });
	let isOrganizer = false;
	if (db) try {
		isOrganizer = (await db.execute(sql`
          SELECT role FROM user_roles WHERE user_id = ${session.user.id}
        `)).rows?.some((r) => r["role"] === "organizer") ?? false;
	} catch {
		isOrganizer = false;
	}
	return next({ context: {
		user: session.user,
		session: session.session,
		isOrganizer
	} });
});
var errorMiddleware = createMiddleware().server(async ({ next }) => {
	try {
		return await next();
	} catch (error) {
		if (error != null && typeof error === "object" && "statusCode" in error) throw error;
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
});
var csrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var startInstance = createStart(() => ({
	functionMiddleware: [attachAuth, requireAuth],
	requestMiddleware: [errorMiddleware, csrfMiddleware]
}));
//#endregion
export { startInstance };
