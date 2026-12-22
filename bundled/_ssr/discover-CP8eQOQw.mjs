import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-CP8eQOQw.js
var getEvents_createServerFn_handler = createServerRpc(
  {
    id: "7b2905a546f8c778ef20f30efda13ab02a6aedd5a719120322513c5278b08377",
    name: "getEvents",
    filename: "src/routes/discover.tsx",
  },
  (opts) => getEvents.__executeServer(opts),
);
var getEvents = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(getEvents_createServerFn_handler, async ({ data: search }) => {
    const {
      q,
      category,
      date_from,
      date_to,
      city,
      featured,
      page = "1",
      limit = "12",
    } = search ?? {};
    let query = supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
        { count: "exact" },
      )
      .eq("status", "published")
      .gte("starts_at", /* @__PURE__ */ new Date().toISOString())
      .order("starts_at", { ascending: true });
    if (q) query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%,venue.ilike.%${q}%`);
    if (category) query = query.eq("category", category);
    if (city) query = query.eq("city", city);
    if (featured === "true") query = query.eq("is_featured", true);
    if (date_from) query = query.gte("starts_at", date_from);
    if (date_to) query = query.lte("starts_at", date_to);
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 12);
    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    query = query.range(from, to);
    const { data, error, count } = await query;
    if (error) throw error;
    return {
      events: data,
      totalCount: count ?? 0,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil((count ?? 0) / limitNum),
    };
  });
var getCategories_createServerFn_handler = createServerRpc(
  {
    id: "df1963b585485b42ce7a0ce86ea62303195e9958aaf62acb68a28d280c024ba3",
    name: "getCategories",
    filename: "src/routes/discover.tsx",
  },
  (opts) => getCategories.__executeServer(opts),
);
var getCategories = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getCategories_createServerFn_handler, async () => {
    const { data, error } = await supabase
      .from("events")
      .select("category")
      .eq("status", "published")
      .gte("starts_at", /* @__PURE__ */ new Date().toISOString());
    if (error) throw error;
    return [...new Set(data.map((e) => e.category))];
  });
var getCities_createServerFn_handler = createServerRpc(
  {
    id: "64c14dc07526fe46f00bf98af0411cb915065ec6f34510c4f6f5d59c1f28ee0f",
    name: "getCities",
    filename: "src/routes/discover.tsx",
  },
  (opts) => getCities.__executeServer(opts),
);
var getCities = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getCities_createServerFn_handler, async () => {
    const { data, error } = await supabase
      .from("events")
      .select("city")
      .eq("status", "published")
      .gte("starts_at", /* @__PURE__ */ new Date().toISOString());
    if (error) throw error;
    return [...new Set(data.map((e) => e.city))];
  });
//#endregion
export {
  getCategories_createServerFn_handler,
  getCities_createServerFn_handler,
  getEvents_createServerFn_handler,
};
