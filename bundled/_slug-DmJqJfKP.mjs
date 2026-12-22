import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import { i as requireAuth, t as assertAuthorized } from "./_ssr/authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DmJqJfKP.js
var getEventBySlug_createServerFn_handler = createServerRpc(
  {
    id: "451cab79e914298e97cfa4f4bd91be2811dcd387643fdcbe1967ef032be0dbd0",
    name: "getEventBySlug",
    filename: "src/routes/events/$slug.tsx",
  },
  (opts) => getEventBySlug.__executeServer(opts),
);
var getEventBySlug = createServerFn({ method: "GET" })
  .validator((slug) => slug)
  .handler(getEventBySlug_createServerFn_handler, async ({ data: slug }) => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity, reserved_quantity, sold_quantity, max_per_customer, sales_start_at, sales_end_at),
        organizers (business_name, contact_email, phone, verification_status)
      `,
      )
      .eq("slug", slug)
      .single();
    if (error) throw error;
    return data;
  });
var createOrder_createServerFn_handler = createServerRpc(
  {
    id: "bce60ed6286d96fa379bdb2df8e1688cb94296eb44048fb5cfaf6c2e3936d9ae",
    name: "createOrder",
    filename: "src/routes/events/$slug.tsx",
  },
  (opts) => createOrder.__executeServer(opts),
);
var createOrder = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createOrder_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const { eventId, ticketTypeId, quantity } = data;
    const userId = context.userId;
    const { data: rpcResult, error: rpcError } = await supabase.rpc("create_order_with_inventory", {
      p_user_id: userId,
      p_event_id: eventId,
      p_ticket_type_id: ticketTypeId,
      p_quantity: quantity,
    });
    if (rpcError) {
      console.error("[createOrder] RPC error:", rpcError);
      throw new Error("Failed to create order");
    }
    const result = rpcResult;
    if (!result.success) throw new Error(result.message || "Failed to create order");
    return {
      orderId: result.order_id,
      transactionReference: result.transaction_reference,
      amount: result.amount,
    };
  });
//#endregion
export { createOrder_createServerFn_handler, getEventBySlug_createServerFn_handler };
