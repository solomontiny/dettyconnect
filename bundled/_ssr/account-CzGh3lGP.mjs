import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { i as requireAuth } from "./authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-CzGh3lGP.js
var getUserTickets_createServerFn_handler = createServerRpc(
  {
    id: "571c9cae95b27366066bfca711e39aa9fe9ec5c6c445d99748c95f4ad1c9d878",
    name: "getUserTickets",
    filename: "src/routes/account.tsx",
  },
  (opts) => getUserTickets.__executeServer(opts),
);
var getUserTickets = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getUserTickets_createServerFn_handler, async ({ context }) => {
    if (!(await requireAuth(context)).authorized) return [];
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        events (id, name, slug, starts_at, ends_at, venue, city, banner_url, category),
        ticket_types (name, price_ngn)
      `,
      )
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  });
var getUserOrders_createServerFn_handler = createServerRpc(
  {
    id: "b326155ce7a369db8323cf46b36d593a92beef4e2ef970daf96dfd297c10bc76",
    name: "getUserOrders",
    filename: "src/routes/account.tsx",
  },
  (opts) => getUserOrders.__executeServer(opts),
);
var getUserOrders = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getUserOrders_createServerFn_handler, async ({ context }) => {
    if (!(await requireAuth(context)).authorized) return [];
    const { data, error } = await supabase
      .from("orders")
      .select(
        `
        *,
        events (id, name, slug, starts_at, venue, city),
        order_items (quantity, unit_price_ngn, ticket_types (name))
      `,
      )
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  });
var getUserProfile_createServerFn_handler = createServerRpc(
  {
    id: "0bac04e88ddd5aac89dcbc7f1550c00d68bebeba3c0e2656aa3ab54d098168eb",
    name: "getUserProfile",
    filename: "src/routes/account.tsx",
  },
  (opts) => getUserProfile.__executeServer(opts),
);
var getUserProfile = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getUserProfile_createServerFn_handler, async ({ context }) => {
    if (!(await requireAuth(context)).authorized)
      return {
        profile: null,
        roles: [],
        email: void 0,
      };
    const supabase = context?.supabase;
    if (!supabase) throw new Error("Supabase client not available");
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", context.userId)
      .single();
    if (profileError) throw profileError;
    const { data: rolesData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId);
    const email = (context?.claims ?? {})["email"];
    return {
      profile,
      roles: rolesData?.map((r) => r.role) ?? [],
      email,
    };
  });
//#endregion
export {
  getUserOrders_createServerFn_handler,
  getUserProfile_createServerFn_handler,
  getUserTickets_createServerFn_handler,
};
