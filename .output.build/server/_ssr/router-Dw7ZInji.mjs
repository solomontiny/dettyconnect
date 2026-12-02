import { i as __toESM } from "../_runtime.mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, h as createRouter, v as createFileRoute, w as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Route$8 } from "../_orderId-DohkekkB.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { t as Route$9 } from "../_slug-Dy0RGaby.mjs";
import { t as Route$10 } from "../_ticketId-BWDom7tl.mjs";
import { t as Route$11 } from "./account-DSINxSqg.mjs";
import { n as getAuth } from "./auth-Cu9eMzGa.mjs";
import { t as Route$12 } from "./apply-DLUfrHmB.mjs";
import { t as Route$13 } from "./checkin-DfkV6AkU.mjs";
import { t as Route$14 } from "./discover-nBgq3Fxi.mjs";
import { n as RootLayout } from "./navigation-ijhDPsJo.mjs";
import { t as Route$15 } from "./organizer-Yb73LRWs.mjs";
import { t as Route$16 } from "./routes-D-CBAKt8.mjs";
import { t as Route$17 } from "./verify-CdWWcHB3.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dw7ZInji.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "DETTYCONNECT | Lagos, What's the Move?" },
			{
				name: "description",
				content: "Discover and book the best events in Lagos. From concerts to conferences, find your next move."
			},
			{
				name: "author",
				content: "DETTYCONNECT"
			},
			{
				property: "og:title",
				content: "DETTYCONNECT | Lagos, What's the Move?"
			},
			{
				property: "og:description",
				content: "Discover and book the best events in Lagos. From concerts to conferences, find your next move."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@DettyConnect"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RootLayout, {})
	});
}
var $$splitComponentImporter$6 = () => import("./admin-DidVl7oU.mjs");
var Route$6 = createFileRoute("/admin")({
	head: () => ({ meta: [
		{ title: "Admin Overview | DETTYCONNECT" },
		{
			name: "description",
			content: "Review DETTYCONNECT platform activity and administration tools."
		},
		{
			property: "og:title",
			content: "Admin Overview | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Review DETTYCONNECT platform activity and administration tools."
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
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./login-BIPOX1wP.mjs");
var Route$5 = createFileRoute("/login")({
	head: () => ({ meta: [
		{ title: "Sign In | DETTYCONNECT" },
		{
			name: "description",
			content: "Sign in to manage your DETTYCONNECT events, bookings, and tickets."
		},
		{
			property: "og:title",
			content: "Sign In | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Sign in to manage your DETTYCONNECT events, bookings, and tickets."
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
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./signup-B9kvmdlU.mjs");
var Route$4 = createFileRoute("/signup")({
	head: () => ({ meta: [
		{ title: "Create an Account | DETTYCONNECT" },
		{
			name: "description",
			content: "Create a DETTYCONNECT account to explore events and manage your tickets."
		},
		{
			property: "og:title",
			content: "Create an Account | DETTYCONNECT"
		},
		{
			property: "og:description",
			content: "Create a DETTYCONNECT account to explore events and manage your tickets."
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
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_-B_7KU1Q9.mjs");
var Route$3 = createFileRoute("/api/auth/$")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	server: { handlers: { ANY: async ({ request }) => {
		try {
			const auth = await getAuth(request);
			const url = new URL(request.url);
			const path = url.pathname.replace("/api/auth", "") || "/";
			const headers = new Headers(request.headers);
			headers.set("x-forwarded-path", path);
			let body = null;
			if (request.method !== "GET" && request.method !== "HEAD") body = await request.arrayBuffer();
			const authRequest = new Request(`${url.origin}/api/auth${path}${url.search}`, {
				method: request.method,
				headers,
				body
			});
			console.log("[Auth API] Handling request:", request.method, path);
			const response = await auth.handler(authRequest);
			console.log("[Auth API] Response status:", response.status);
			return response;
		} catch (error) {
			console.error("[Auth API] Error:", error);
			const message = error instanceof Error ? error.message : String(error);
			const stack = error instanceof Error ? error.stack : void 0;
			return new Response(JSON.stringify({
				error: "Internal Server Error",
				message,
				stack
			}), {
				status: 500,
				headers: { "content-type": "application/json" }
			});
		}
	} } }
});
var $$splitComponentImporter$2 = () => import("./profile-DZ6ROHiL.mjs");
var Route$2 = createFileRoute("/api/user/profile")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	server: { handlers: { GET: async ({ request }) => {
		try {
			const session = await (await getAuth(request)).api.getSession({ headers: request.headers });
			if (!session?.session || !session?.user) return new Response(JSON.stringify({ error: "Unauthorized" }), {
				status: 401,
				headers: { "Content-Type": "application/json" }
			});
			const userId = session.user.id;
			if (!db) return new Response(JSON.stringify({ error: "Database not configured" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
			const profileResult = await db.execute(sql`
            SELECT p.full_name, p.phone, p.avatar_url
            FROM profiles p
            JOIN user_profile_map upm ON upm.profile_id = p.id
            WHERE upm.user_id = ${userId}
          `);
			if (profileResult.rows.length === 0) return new Response(JSON.stringify({ error: "Profile not found" }), {
				status: 404,
				headers: { "Content-Type": "application/json" }
			});
			const profile = profileResult.rows[0];
			return new Response(JSON.stringify({
				full_name: profile["full_name"],
				phone: profile["phone"],
				avatar_url: profile["avatar_url"]
			}), {
				status: 200,
				headers: { "Content-Type": "application/json" }
			});
		} catch (error) {
			console.error("[User Profile API] Error:", error);
			return new Response(JSON.stringify({ error: "Internal server error" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
		}
	} } }
});
var $$splitComponentImporter$1 = () => import("./roles-CegMUFvh.mjs");
var Route$1 = createFileRoute("/api/user/roles")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	server: { handlers: { GET: async ({ request }) => {
		try {
			const session = await (await getAuth(request)).api.getSession({ headers: request.headers });
			if (!session?.session || !session?.user) return new Response(JSON.stringify({ error: "Unauthorized" }), {
				status: 401,
				headers: { "Content-Type": "application/json" }
			});
			const userId = session.user.id;
			if (!db) return new Response(JSON.stringify({ error: "Database not configured" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
			const roles = (await db.execute(sql`
            SELECT ur.role
            FROM user_roles ur
            JOIN user_profile_map upm ON upm.profile_id = ur.user_id
            WHERE upm.user_id = ${userId}
            ORDER BY
              CASE ur.role
                WHEN 'admin' THEN 1
                WHEN 'staff' THEN 2
                WHEN 'organizer' THEN 3
                WHEN 'customer' THEN 4
                ELSE 5
              END
          `)).rows.map((r) => r["role"]);
			return new Response(JSON.stringify({ roles }), {
				status: 200,
				headers: { "Content-Type": "application/json" }
			});
		} catch (error) {
			console.error("[User Roles API] Error:", error);
			return new Response(JSON.stringify({ error: "Internal server error" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
		}
	} } }
});
var $$splitComponentImporter = () => import("./paystack-Be6F7bpZ.mjs");
async function hmacSha512(key, data) {
	const encoder = new TextEncoder();
	const keyData = encoder.encode(key);
	const messageData = encoder.encode(data);
	const cryptoKey = await crypto.subtle.importKey("raw", keyData, {
		name: "HMAC",
		hash: "SHA-512"
	}, false, ["sign"]);
	const signature = await crypto.subtle.sign("HMAC", cryptoKey, messageData);
	return Array.from(new Uint8Array(signature)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function timingSafeEqual(a, b) {
	if (a.length !== b.length) return false;
	let result = 0;
	for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return result === 0;
}
async function verifyPaystackSignature(payload, signature, secret) {
	if (!signature) return false;
	return timingSafeEqual(signature, await hmacSha512(secret, payload));
}
async function verifyTransactionWithPaystack(reference, secretKey) {
	const result = await (await fetch(`https://api.paystack.co/transaction/verify/${reference}`, { headers: { Authorization: `Bearer ${secretKey}` } })).json();
	if (!result.status) return {
		success: false,
		error: result.message || "Paystack verification failed"
	};
	return {
		success: true,
		data: result.data
	};
}
var Route = createFileRoute("/api/webhooks/paystack")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	server: { handlers: { POST: async ({ request }) => {
		function getEnv(key) {
			if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) return globalThis.__env__[key];
			return processModule.env[key];
		}
		const paystackSecret = getEnv("PAYSTACK_SECRET_KEY");
		if (!paystackSecret) {
			console.error("[Webhook] Missing PAYSTACK_SECRET_KEY");
			return new Response(JSON.stringify({ error: "Server configuration error" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
		}
		const signature = request.headers.get("x-paystack-signature");
		const rawBody = await request.text();
		if (!await verifyPaystackSignature(rawBody, signature, paystackSecret)) {
			console.warn("[Webhook] Invalid signature");
			return new Response(JSON.stringify({ error: "Invalid signature" }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		let payload;
		try {
			payload = JSON.parse(rawBody);
		} catch {
			return new Response(JSON.stringify({ error: "Invalid JSON" }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		if (payload.event !== "charge.success") return new Response(JSON.stringify({ received: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
		const { reference, amount, currency, metadata } = payload.data;
		const orderId = metadata?.orderId;
		if (!orderId) {
			console.error("[Webhook] No orderId in metadata");
			return new Response(JSON.stringify({ error: "Missing orderId" }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		const verification = await verifyTransactionWithPaystack(reference, paystackSecret);
		if (!verification.success || !verification.data) {
			console.error("[Webhook] Paystack verification failed:", verification.error);
			return new Response(JSON.stringify({ error: verification.error }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		const verifiedData = verification.data;
		if (verifiedData.status !== "success") return new Response(JSON.stringify({ error: "Transaction not successful" }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		if (verifiedData.currency !== "NGN") return new Response(JSON.stringify({ error: "Invalid currency" }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const paidAmount = verifiedData.amount / 100;
		if (!db) {
			console.error("[Webhook] Database not configured");
			return new Response(JSON.stringify({ error: "Database not configured" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
		}
		const orderResult = await db.execute(sql`
          SELECT * FROM orders WHERE id = ${orderId} AND transaction_reference = ${reference}
        `);
		if (!orderResult.rows[0]) {
			console.error("[Webhook] Order not found:", orderId);
			return new Response(JSON.stringify({ error: "Order not found" }), {
				status: 404,
				headers: { "Content-Type": "application/json" }
			});
		}
		if (paidAmount !== orderResult.rows[0]["amount_ngn"]) {
			await db.execute(sql`
            UPDATE orders SET payment_status = 'failed', updated_at = NOW() WHERE id = ${orderId}
          `);
			return new Response(JSON.stringify({ error: "Amount mismatch" }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		const rpcResult = await db.execute(sql`
          SELECT * FROM process_payment_atomic(${orderId}, ${reference}, 'paystack')
        `);
		if (!rpcResult.rows[0]) {
			console.error("[Webhook] RPC error: no result");
			return new Response(JSON.stringify({ error: "Payment processing failed" }), {
				status: 500,
				headers: { "Content-Type": "application/json" }
			});
		}
		const result = rpcResult.rows[0];
		if (!result.success) {
			if (result.message === "Already processed" || result.message === "Payment already verified" || result.message === "Payment already processed") return new Response(JSON.stringify({
				received: true,
				message: result.message
			}), {
				status: 200,
				headers: { "Content-Type": "application/json" }
			});
			console.error("[Webhook] Payment processing failed:", result.message);
			return new Response(JSON.stringify({ error: result.message }), {
				status: 400,
				headers: { "Content-Type": "application/json" }
			});
		}
		console.log(`[Webhook] Payment verified for order ${orderId}, reference ${reference}, tickets issued: ${result.tickets_issued}`);
		return new Response(JSON.stringify({
			received: true,
			message: "Payment processed",
			tickets_issued: result.tickets_issued
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} } }
});
var IndexRoute = Route$16.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var AccountRoute = Route$11.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$7
});
var AdminRoute = Route$6.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$7
});
var DiscoverRoute = Route$14.update({
	id: "/discover",
	path: "/discover",
	getParentRoute: () => Route$7
});
var LoginRoute = Route$5.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$7
});
var OrganizerRoute = Route$15.update({
	id: "/organizer",
	path: "/organizer",
	getParentRoute: () => Route$7
});
var SignupRoute = Route$4.update({
	id: "/signup",
	path: "/signup",
	getParentRoute: () => Route$7
});
var CheckoutOrderIdRoute = Route$8.update({
	id: "/checkout/$orderId",
	path: "/checkout/$orderId",
	getParentRoute: () => Route$7
});
var EventsSlugRoute = Route$9.update({
	id: "/events/$slug",
	path: "/events/$slug",
	getParentRoute: () => Route$7
});
var OrganizerApplyRoute = Route$12.update({
	id: "/apply",
	path: "/apply",
	getParentRoute: () => OrganizerRoute
});
var OrganizerCheckinRoute = Route$13.update({
	id: "/checkin",
	path: "/checkin",
	getParentRoute: () => OrganizerRoute
});
var TicketsTicketIdRoute = Route$10.update({
	id: "/tickets/$ticketId",
	path: "/tickets/$ticketId",
	getParentRoute: () => Route$7
});
var ApiAuthSplatRoute = Route$3.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$7
});
var ApiUserProfileRoute = Route$2.update({
	id: "/api/user/profile",
	path: "/api/user/profile",
	getParentRoute: () => Route$7
});
var ApiUserRolesRoute = Route$1.update({
	id: "/api/user/roles",
	path: "/api/user/roles",
	getParentRoute: () => Route$7
});
var ApiWebhooksPaystackRoute = Route.update({
	id: "/api/webhooks/paystack",
	path: "/api/webhooks/paystack",
	getParentRoute: () => Route$7
});
var CheckoutOrderIdVerifyRoute = Route$17.update({
	id: "/verify",
	path: "/verify",
	getParentRoute: () => CheckoutOrderIdRoute
});
var OrganizerRouteChildren = {
	OrganizerApplyRoute,
	OrganizerCheckinRoute
};
var OrganizerRouteWithChildren = OrganizerRoute._addFileChildren(OrganizerRouteChildren);
var CheckoutOrderIdRouteChildren = { CheckoutOrderIdVerifyRoute };
var rootRouteChildren = {
	IndexRoute,
	AccountRoute,
	AdminRoute,
	DiscoverRoute,
	LoginRoute,
	OrganizerRoute: OrganizerRouteWithChildren,
	SignupRoute,
	CheckoutOrderIdRoute: CheckoutOrderIdRoute._addFileChildren(CheckoutOrderIdRouteChildren),
	EventsSlugRoute,
	TicketsTicketIdRoute,
	ApiAuthSplatRoute,
	ApiUserProfileRoute,
	ApiUserRolesRoute,
	ApiWebhooksPaystackRoute
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
