import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BkuCEV3j.js
var $$splitComponentImporter = () => import("./admin-Cchw4ncj.mjs");
var getAdminStats = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("15cd0173a0b5b91e1bd987c0c05c3bbd4b0b6dca270202967a21d28f2ce87afc"));
var getAdminUsers = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(createSsrRpc("c06c83571af059fc57eb3610c05acc2ecb7014026a6db1333868c2e37afbb8c1"));
var getAdminEvents = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(createSsrRpc("caeca4ff24ba9914b34590d388ab3aa619d477a89969cdde1bfd59e14f759b6c"));
var getAdminOrders = createServerFn({ method: "GET" })
  .validator((search) => search)
  .handler(createSsrRpc("a418128ff9b1115b7a303ca277aa7226ffe09bacc85ac8a8ee4bc4ff7ba4dd4c"));
var updateUserRole = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("db31292ad4d7527a1941d9e2009dbc0ac4c2179cfacbb31f7928077a2a1fb269"));
var updateEventStatus = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("51731b5983ca43bb0a4bdc04a67de58fdbf195dd5676f2ae0d1632b4c36f73b7"));
var Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Overview | DETTYCONNECT" },
      {
        name: "description",
        content: "Review DETTYCONNECT platform activity and administration tools.",
      },
      {
        property: "og:title",
        content: "Admin Overview | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Review DETTYCONNECT platform activity and administration tools.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  beforeLoad: async ({ context }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) throw { redirect: "/login" };
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw { redirect: "/" };
  },
});
//#endregion
export {
  getAdminUsers as a,
  getAdminStats as i,
  getAdminEvents as n,
  updateEventStatus as o,
  getAdminOrders as r,
  updateUserRole as s,
  Route as t,
};
