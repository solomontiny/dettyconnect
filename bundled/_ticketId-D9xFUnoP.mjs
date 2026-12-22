import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import {
  c as requireTicketOwnership,
  i as requireAuth,
  t as assertAuthorized,
} from "./_ssr/authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_ticketId-D9xFUnoP.js
var getTicketDetails_createServerFn_handler = createServerRpc(
  {
    id: "2b8005e323723833d1a18b5104ba68d635b11460c7ddf5b4ab1376317945bec7",
    name: "getTicketDetails",
    filename: "src/routes/tickets/$ticketId.tsx",
  },
  (opts) => getTicketDetails.__executeServer(opts),
);
var getTicketDetails = createServerFn({ method: "GET" })
  .validator((ticketId) => ticketId)
  .handler(getTicketDetails_createServerFn_handler, async ({ data: ticketId, context }) => {
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const ownershipResult = await requireTicketOwnership(context, ticketId);
    assertAuthorized(ownershipResult);
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        events (id, name, slug, starts_at, ends_at, venue, city, banner_url, category),
        ticket_types (name, price_ngn)
      `,
      )
      .eq("id", ticketId)
      .single();
    if (error || !data) throw new Error("Ticket not found");
    return data;
  });
//#endregion
export { getTicketDetails_createServerFn_handler };
