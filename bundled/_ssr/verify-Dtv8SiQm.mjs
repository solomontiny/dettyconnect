import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import {
  a as requireOrderOwnership,
  i as requireAuth,
  t as assertAuthorized,
} from "./authz-CZaqYywk.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-Dtv8SiQm.js
var verifyPaystackPayment_createServerFn_handler = createServerRpc(
  {
    id: "7be3c7174d6188c37d70b5cb8739d034d795a8563909ff5b6d3c7df6d14156a7",
    name: "verifyPaystackPayment",
    filename: "src/routes/checkout/$orderId/verify.tsx",
  },
  (opts) => verifyPaystackPayment.__executeServer(opts),
);
var verifyPaystackPayment = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(verifyPaystackPayment_createServerFn_handler, async ({ data, context }) => {
    const { orderId, reference } = data;
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const ownershipResult = await requireOrderOwnership(context, orderId);
    assertAuthorized(ownershipResult);
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .eq("transaction_reference", reference)
      .single();
    if (orderError || !order) throw new Error("Order not found");
    if (order.payment_status === "paid")
      return {
        success: true,
        orderId,
        message: "Payment already verified",
        ticketsIssued: 0,
      };
    const paystackSecret =
      context?.env?.PAYSTACK_SECRET_KEY ?? processModule.env["PAYSTACK_SECRET_KEY"];
    if (!paystackSecret) throw new Error("Payment configuration error");
    const result = await (
      await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
        headers: { Authorization: `Bearer ${paystackSecret}` },
      })
    ).json();
    if (!result.status || result.data.status !== "success") {
      await supabase.from("orders").update({ payment_status: "failed" }).eq("id", orderId);
      return {
        success: false,
        orderId,
        message: result.message || "Payment verification failed",
      };
    }
    if (result.data.amount / 100 !== order.amount_ngn) {
      await supabase.from("orders").update({ payment_status: "failed" }).eq("id", orderId);
      return {
        success: false,
        orderId,
        message: "Amount mismatch",
      };
    }
    const { data: rpcResult, error: rpcError } = await supabase.rpc("process_payment_atomic", {
      p_order_id: orderId,
      p_provider_reference: reference,
      p_provider: "paystack",
    });
    if (rpcError) {
      console.error("[Verify] RPC error:", rpcError);
      return {
        success: false,
        orderId,
        message: "Payment processing failed",
      };
    }
    const rpcData = rpcResult;
    if (!rpcData.success) {
      if (
        rpcData.message === "Already processed" ||
        rpcData.message === "Payment already verified" ||
        rpcData.message === "Payment already processed"
      )
        return {
          success: true,
          orderId,
          message: rpcData.message,
          ticketsIssued: 0,
        };
      console.error("[Verify] Payment processing failed:", rpcData.message);
      return {
        success: false,
        orderId,
        message: rpcData.message,
      };
    }
    return {
      success: true,
      orderId,
      message: "Payment verified successfully",
      ticketsIssued: rpcData.tickets_issued,
    };
  });
//#endregion
export { verifyPaystackPayment_createServerFn_handler };
