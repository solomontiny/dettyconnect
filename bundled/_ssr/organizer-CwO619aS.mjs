import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-CwO619aS.js
var $$splitComponentImporter = () => import("./organizer-_If1QTQ5.mjs");
var getOrganizerEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("a3aa7d3fa2240e02d3c4f071f61f094c9dea1538b2403dc85bb7073e6c2efe4e"));
var getOrganizerStats = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("245df188f80f05d6f7f8be6c22604eaa2f8d95d985a282b5fc26d626e10dd5e3"));
var createEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("dad10cd5b8be7d0bb82119a524483d3ddf74cf4094b71c4449f441d6e88fb163"));
var updateEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("fb950d4e501859c9fe7bb78c0b46b045a2dce55dc8db37ba9e53df609afbc46f"));
var deleteEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("78744144f042ad2ac8d162df4ca2f9bda9088390f94fdf934a24f1a0e1503d68"));
var Route = createFileRoute("/organizer")({
  head: () => ({
    meta: [
      { title: "Organizer Dashboard | DETTYCONNECT" },
      {
        name: "description",
        content: "Manage your DETTYCONNECT events, attendees, and organizer activity.",
      },
      {
        property: "og:title",
        content: "Organizer Dashboard | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Manage your DETTYCONNECT events, attendees, and organizer activity.",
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
    if (!roles?.some((r) => r.role === "organizer" || r.role === "admin"))
      throw { redirect: "/organizer/apply" };
  },
});
//#endregion
export {
  getOrganizerStats as a,
  getOrganizerEvents as i,
  createEvent as n,
  updateEvent as o,
  deleteEvent as r,
  Route as t,
};
