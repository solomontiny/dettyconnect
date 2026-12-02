import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { i as requireOrderOwnership, r as requireAuth, t as assertAuthorized } from "./authz-BQLHp6KQ.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-D2pFcaad.js
var verifyPaystackPayment_createServerFn_handler = createServerRpc({
	id: "7be3c7174d6188c37d70b5cb8739d034d795a8563909ff5b6d3c7df6d14156a7",
	name: "verifyPaystackPayment",
	filename: "src/routes/checkout/$orderId/verify.tsx"
}, (opts) => verifyPaystackPayment.__executeServer(opts));
var verifyPaystackPayment = createServerFn({ method: "POST" }).validator((data) => data).handler(verifyPaystackPayment_createServerFn_handler, async ({ data, context }) => {
	const { orderId, reference } = data;
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	const ownershipResult = await requireOrderOwnership(context, orderId);
	assertAuthorized(ownershipResult);
	if (!db) throw new Error("Database not configured");
	const orderResult = await db.execute(sql`
      SELECT * FROM orders WHERE id = ${orderId} AND transaction_reference = ${reference}
    `);
	if (!orderResult.rows[0]) throw new Error("Order not found");
	const order = orderResult.rows[0];
	if (order["payment_status"] === "paid") return {
		success: true,
		orderId,
		message: "Payment already verified",
		ticketsIssued: 0
	};
	function getEnv(key) {
		if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) return globalThis.__env__[key];
		return processModule.env[key];
	}
	const paystackSecret = getEnv("PAYSTACK_SECRET_KEY");
	if (!paystackSecret) throw new Error("Payment configuration error");
	const result = await (await fetch(`https://api.paystack.co/transaction/verify/${reference}`, { headers: { Authorization: `Bearer ${paystackSecret}` } })).json();
	if (!result.status || result.data.status !== "success") {
		await db.execute(sql`
        UPDATE orders SET payment_status = 'failed', updated_at = NOW() WHERE id = ${orderId}
      `);
		return {
			success: false,
			orderId,
			message: result.message || "Payment verification failed"
		};
	}
	if (result.data.amount / 100 !== order["amount_ngn"]) {
		await db.execute(sql`
        UPDATE orders SET payment_status = 'failed', updated_at = NOW() WHERE id = ${orderId}
      `);
		return {
			success: false,
			orderId,
			message: "Amount mismatch"
		};
	}
	const rpcResult = await db.execute(sql`
      SELECT * FROM process_payment_atomic(${orderId}, ${reference}, 'paystack')
    `);
	if (!rpcResult.rows[0]) {
		console.error("[Verify] RPC error: no result");
		return {
			success: false,
			orderId,
			message: "Payment processing failed"
		};
	}
	const rpcData = rpcResult.rows[0];
	if (!rpcData.success) {
		if (rpcData.message === "Already processed" || rpcData.message === "Payment already verified" || rpcData.message === "Payment already processed") return {
			success: true,
			orderId,
			message: rpcData.message,
			ticketsIssued: 0
		};
		console.error("[Verify] Payment processing failed:", rpcData.message);
		return {
			success: false,
			orderId,
			message: rpcData.message
		};
	}
	return {
		success: true,
		orderId,
		message: "Payment verified successfully",
		ticketsIssued: rpcData.tickets_issued
	};
});
//#endregion
export { verifyPaystackPayment_createServerFn_handler };
