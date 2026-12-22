import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CvpxnoWi.js
var getFeaturedEvents_createServerFn_handler = createServerRpc(
  {
    id: "8c7a30145d6da1382f535993aca1625d31e0a4e9b9657bb300868901e0ff41f1",
    name: "getFeaturedEvents",
    filename: "src/routes/index.tsx",
  },
  (opts) => getFeaturedEvents.__executeServer(opts),
);
var getFeaturedEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getFeaturedEvents_createServerFn_handler, async () => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
      )
      .eq("status", "published")
      .eq("is_featured", true)
      .gte("starts_at", /* @__PURE__ */ new Date().toISOString())
      .order("starts_at", { ascending: true })
      .limit(6);
    if (error) throw error;
    return data;
  });
var getUpcomingEvents_createServerFn_handler = createServerRpc(
  {
    id: "e7d56f4647bf6d00018325ae10f3cacc498f3f1bc2a37d25c2ce19ecdcca6614",
    name: "getUpcomingEvents",
    filename: "src/routes/index.tsx",
  },
  (opts) => getUpcomingEvents.__executeServer(opts),
);
var getUpcomingEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getUpcomingEvents_createServerFn_handler, async () => {
    const { data, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity)
      `,
      )
      .eq("status", "published")
      .gte("starts_at", /* @__PURE__ */ new Date().toISOString())
      .order("starts_at", { ascending: true })
      .limit(8);
    if (error) throw error;
    return data;
  });
var getCategories_createServerFn_handler = createServerRpc(
  {
    id: "28ebaeefda47b7ddb4dac102cc2fc536e6092f2a91ca521f2c59329d90d3032f",
    name: "getCategories",
    filename: "src/routes/index.tsx",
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
//#endregion
export {
  getCategories_createServerFn_handler,
  getFeaturedEvents_createServerFn_handler,
  getUpcomingEvents_createServerFn_handler,
};
