import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { i as requireAuth, t as assertAuthorized } from "./authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-CA7Ralm6.js
var applyOrganizer_createServerFn_handler = createServerRpc(
  {
    id: "7e7e0c85f95e13391fdec4e65c92eb79ca7aa5df1319c17f4ea8bb5be0c5c68d",
    name: "applyOrganizer",
    filename: "src/routes/organizer/apply.tsx",
  },
  (opts) => applyOrganizer.__executeServer(opts),
);
var applyOrganizer = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(applyOrganizer_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireAuth(context);
    assertAuthorized(authResult);
    const userId = context.userId;
    const { data: existing } = await supabase
      .from("organizers")
      .select("id")
      .eq("user_id", userId)
      .single();
    if (existing) throw new Error("You already have an organizer application");
    const { data: organizer, error } = await supabase
      .from("organizers")
      .insert({
        user_id: userId,
        business_name: data.business_name,
        contact_email: data.contact_email,
        phone: data.phone,
        description: data.description,
        verification_status: "pending",
      })
      .select()
      .single();
    if (error) throw error;
    await supabase
      .from("user_roles")
      .insert({
        user_id: userId,
        role: "organizer",
      })
      .onConflict("user_id, role")
      .ignore();
    return organizer;
  });
//#endregion
export { applyOrganizer_createServerFn_handler };
