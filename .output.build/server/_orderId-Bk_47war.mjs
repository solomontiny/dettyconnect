import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import { _ as initializePaystackPayment, c as getOrderById, l as getOrderForCheckout } from "./_ssr/neon-queries-DUBrz80X.mjs";
import { i as requireOrderOwnership, r as requireAuth, t as assertAuthorized } from "./_ssr/authz-BQLHp6KQ.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/_orderId-Bk_47war.js
var getOrderForCheckoutFn_createServerFn_handler = createServerRpc({
	id: "271f8c0fc08271e31bbb96113a800646e055ce0c4e6108e258bc255df642791f",
	name: "getOrderForCheckoutFn",
	filename: "src/routes/checkout/$orderId.tsx"
}, (opts) => getOrderForCheckoutFn.__executeServer(opts));
var getOrderForCheckoutFn = createServerFn({ method: "GET" }).validator((orderId) => orderId).handler(getOrderForCheckoutFn_createServerFn_handler, async ({ data: orderId, context }) => {
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	const ownershipResult = await requireOrderOwnership(context, orderId);
	assertAuthorized(ownershipResult);
	const order = await getOrderForCheckout(orderId, context.userId);
	if (!order) throw new Error("Order not found");
	return order;
});
var initializePaystackPaymentFn_createServerFn_handler = createServerRpc({
	id: "6c64ce7d58b7c28574dd52c4a21dc9b573e7985b508c8d03540f6dc612950270",
	name: "initializePaystackPaymentFn",
	filename: "src/routes/checkout/$orderId.tsx"
}, (opts) => initializePaystackPaymentFn.__executeServer(opts));
var initializePaystackPaymentFn = createServerFn({ method: "POST" }).validator((data) => data).handler(initializePaystackPaymentFn_createServerFn_handler, async ({ data, context }) => {
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	const { orderId, email, origin } = data;
	const ownershipResult = await requireOrderOwnership(context, orderId);
	assertAuthorized(ownershipResult);
	function getEnv(key) {
		if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) return globalThis.__env__[key];
		return processModule.env[key];
	}
	const paystackSecret = getEnv("PAYSTACK_SECRET_KEY");
	if (!paystackSecret) throw new Error("Payment configuration error");
	if (!await getOrderById(orderId)) throw new Error("Order not found");
	return await initializePaystackPayment(orderId, email, origin, paystackSecret);
});
//#endregion
export { getOrderForCheckoutFn_createServerFn_handler, initializePaystackPaymentFn_createServerFn_handler };
