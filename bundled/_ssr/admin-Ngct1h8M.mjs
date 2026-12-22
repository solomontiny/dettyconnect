import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { r as requireAdmin } from "./authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-Ngct1h8M.js
var getAdminStats_createServerFn_handler = createServerRpc(
  {
    id: "15cd0173a0b5b91e1bd987c0c05c3bbd4b0b6dca270202967a21d28f2ce87afc",
    name: "getAdminStats",
    filename: "src/routes/admin.tsx",
  },
  (opts) => getAdminStats.__executeServer(opts),
);
var getAdminStats = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getAdminStats_createServerFn_handler, async ({ context }) => {
    if (!(await requireAdmin(context)).authorized)
      return {
        totalUsers: 0,
        totalEvents: 0,
        totalOrders: 0,
        totalRevenue: 0,
      };
    const [
      { count: totalUsers },
      { count: totalEvents },
      { count: totalOrders },
      { data: revenueData },
    ] = await Promise.all([
      supabase.from("profiles").select("*", {
        count: "exact",
        head: true,
      }),
      supabase.from("events").select("*", {
        count: "exact",
        head: true,
      }),
      supabase.from("orders").select("*", {
        count: "exact",
        head: true,
      }),
      supabase.from("orders").select("amount_ngn").eq("payment_status", "paid"),
    ]);
    const totalRevenue = revenueData?.reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0;
    return {
      totalUsers: totalUsers ?? 0,
      totalEvents: totalEvents ?? 0,
      totalOrders: totalOrders ?? 0,
      totalRevenue,
    };
  });
var getAdminUsers_createServerFn_handler = createServerRpc(
  {
    id: "c06c83571af059fc57eb3610c05acc2ecb7014026a6db1333868c2e37afbb8c1",
    name: "getAdminUsers",
    filename: "src/routes/admin.tsx",
  },
  (opts) => getAdminUsers.__executeServer(opts),
);
var getAdminUsers = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(getAdminUsers_createServerFn_handler, async ({ search, context }) => {
    if (!(await requireAdmin(context)).authorized)
      return {
        users: [],
        totalCount: 0,
        page: 1,
        totalPages: 0,
      };
    const { q, role, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    let query = supabase
      .from("profiles")
      .select(
        `
        *,
        user_roles (role),
        organizers (verification_status)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);
    if (q) query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`);
    if (role) query = query.filter("user_roles.role", "eq", role);
    const { data, error, count } = await query;
    if (error) throw error;
    return {
      users: data.map((u) => ({
        id: u.id,
        email: u.email,
        full_name: u.full_name,
        created_at: u.created_at,
        roles: u.user_roles?.map((r) => r.role) ?? [],
        organizers: u.organizers ?? null,
      })),
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });
var getAdminEvents_createServerFn_handler = createServerRpc(
  {
    id: "caeca4ff24ba9914b34590d388ab3aa619d477a89969cdde1bfd59e14f759b6c",
    name: "getAdminEvents",
    filename: "src/routes/admin.tsx",
  },
  (opts) => getAdminEvents.__executeServer(opts),
);
var getAdminEvents = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(getAdminEvents_createServerFn_handler, async ({ search, context }) => {
    if (!(await requireAdmin(context)).authorized)
      return {
        events: [],
        totalCount: 0,
        page: 1,
        totalPages: 0,
      };
    const { q, status, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    let query = supabase
      .from("events")
      .select(
        `
        *,
        organizers (business_name, user_id),
        profiles (full_name, email)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);
    if (q) query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%`);
    if (status) query = query.eq("status", status);
    const { data, error, count } = await query;
    if (error) throw error;
    return {
      events: data,
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });
var getAdminOrders_createServerFn_handler = createServerRpc(
  {
    id: "a418128ff9b1115b7a303ca277aa7226ffe09bacc85ac8a8ee4bc4ff7ba4dd4c",
    name: "getAdminOrders",
    filename: "src/routes/admin.tsx",
  },
  (opts) => getAdminOrders.__executeServer(opts),
);
var getAdminOrders = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(getAdminOrders_createServerFn_handler, async ({ search, context }) => {
    if (!(await requireAdmin(context)).authorized)
      return {
        orders: [],
        totalCount: 0,
        page: 1,
        totalPages: 0,
      };
    const { status, page = "1", limit = "20" } = search;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    let query = supabase
      .from("orders")
      .select(
        `
        *,
        events (name),
        profiles (full_name, email)
      `,
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range(from, to);
    if (status) query = query.eq("payment_status", status);
    const { data, error, count } = await query;
    if (error) throw error;
    return {
      orders: data,
      totalCount: count ?? 0,
      page: pageNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });
var updateUserRole_createServerFn_handler = createServerRpc(
  {
    id: "db31292ad4d7527a1941d9e2009dbc0ac4c2179cfacbb31f7928077a2a1fb269",
    name: "updateUserRole",
    filename: "src/routes/admin.tsx",
  },
  (opts) => updateUserRole.__executeServer(opts),
);
var updateUserRole = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(updateUserRole_createServerFn_handler, async ({ data, context }) => {
    if (!(await requireAdmin(context)).authorized) throw new Error("Admin access required");
    if (data.action === "add") {
      const { error } = await supabase
        .from("user_roles")
        .insert({
          user_id: data.userId,
          role: data.role,
        })
        .onConflict("user_id, role")
        .ignore();
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from("user_roles")
        .delete()
        .eq("user_id", data.userId)
        .eq("role", data.role);
      if (error) throw error;
    }
    return { success: true };
  });
var updateEventStatus_createServerFn_handler = createServerRpc(
  {
    id: "51731b5983ca43bb0a4bdc04a67de58fdbf195dd5676f2ae0d1632b4c36f73b7",
    name: "updateEventStatus",
    filename: "src/routes/admin.tsx",
  },
  (opts) => updateEventStatus.__executeServer(opts),
);
var updateEventStatus = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(updateEventStatus_createServerFn_handler, async ({ data, context }) => {
    if (!(await requireAdmin(context)).authorized) throw new Error("Admin access required");
    const { error } = await supabase
      .from("events")
      .update({ status: data.status })
      .eq("id", data.eventId);
    if (error) throw error;
    return { success: true };
  });
//#endregion
export {
  getAdminEvents_createServerFn_handler,
  getAdminOrders_createServerFn_handler,
  getAdminStats_createServerFn_handler,
  getAdminUsers_createServerFn_handler,
  updateEventStatus_createServerFn_handler,
  updateUserRole_createServerFn_handler,
};
