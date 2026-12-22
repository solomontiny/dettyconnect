import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import {
  n as getOrganizerId,
  o as requireOrganizer,
  t as assertAuthorized,
} from "./authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkin-D-vYFeyF.js
var getOrganizerEventsForCheckin_createServerFn_handler = createServerRpc(
  {
    id: "2556c9da40d779bc26c8c83f5f82230f0baf7b900e6f5f1351a275a3dad89f25",
    name: "getOrganizerEventsForCheckin",
    filename: "src/routes/organizer/checkin.tsx",
  },
  (opts) => getOrganizerEventsForCheckin.__executeServer(opts),
);
var getOrganizerEventsForCheckin = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getOrganizerEventsForCheckin_createServerFn_handler, async ({ context }) => {
    const authResult = await requireOrganizer(context);
    assertAuthorized(authResult);
    const organizerId = await getOrganizerId(context.userId);
    if (!organizerId) throw new Error("Not an organizer");
    const { data, error } = await supabase
      .from("events")
      .select("id, name, status")
      .eq("organizer_id", organizerId)
      .in("status", ["published", "cancelled"])
      .order("starts_at", { ascending: true });
    if (error) throw error;
    return data;
  });
//#endregion
export { getOrganizerEventsForCheckin_createServerFn_handler };
