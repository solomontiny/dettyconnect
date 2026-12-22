import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import {
  a as requireOrderOwnership,
  i as requireAuth,
  t as assertAuthorized,
} from "./_ssr/authz-CZaqYywk.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/_orderId-DuTNw1P9.js
var getOrderForCheckout_createServerFn_handler = createServerRpc(
  {
    id: "decfa7fd44cea19596aa1f135bcdc1b762ce03672e6cfb68dd63ace2acc2fde4",
    name: "getOrderForCheckout",
    filename: "src/routes/checkout/$orderId.tsx",
  },
  (opts) => getOrderForCheckout.__executeServer(opts),
);
var getOrderForCheckout = createServerFn({ method: "GET" })
  .validator((orderId) => orderId)
  .handler(getOrderForCheckout_createServerFn_handler, async ({ data: orderId, context }) => {
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const ownershipResult = await requireOrderOwnership(context, orderId);
    assertAuthorized(ownershipResult);
    const { data, error } = await supabase
      .from("orders")
      .select(
        `
        *,
        events (id, name, slug, starts_at, ends_at, venue, city, banner_url),
        order_items (quantity, unit_price_ngn, ticket_types (id, name))
      `,
      )
      .eq("id", orderId)
      .single();
    if (error || !data) throw new Error("Order not found");
    return data;
  });
var initializePaystackPayment_createServerFn_handler = createServerRpc(
  {
    id: "d45c23fefc651b6cf07b429941bd2131a57b4862a6ca0533149b6c8b004c4ce0",
    name: "initializePaystackPayment",
    filename: "src/routes/checkout/$orderId.tsx",
  },
  (opts) => initializePaystackPayment.__executeServer(opts),
);
var initializePaystackPayment = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(initializePaystackPayment_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const { orderId, email, origin } = data;
    const ownershipResult = await requireOrderOwnership(context, orderId);
    assertAuthorized(ownershipResult);
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();
    if (error || !order) throw new Error("Order not found");
    const paystackSecret =
      context?.env?.PAYSTACK_SECRET_KEY ?? processModule.env["PAYSTACK_SECRET_KEY"];
    if (!paystackSecret) throw new Error("Payment configuration error");
    const callbackUrl = `${origin}/checkout/${orderId}/verify`;
    const idempotencyKey = order.transaction_reference;
    const result = await (
      await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          email,
          amount: order.amount_ngn * 100,
          reference: order.transaction_reference,
          callback_url: callbackUrl,
          metadata: { orderId },
          channels: ["card", "bank", "ussd", "qr", "mobile_money", "bank_transfer"],
        }),
      })
    ).json();
    if (!result.status) throw new Error(result.message || "Failed to initialize payment");
    return { authorizationUrl: result.data.authorization_url };
  });
//#endregion
export {
  getOrderForCheckout_createServerFn_handler,
  initializePaystackPayment_createServerFn_handler,
};
