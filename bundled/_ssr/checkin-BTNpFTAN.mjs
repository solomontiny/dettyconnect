import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkin-BTNpFTAN.js
var $$splitComponentImporter = () => import("./checkin-5VwxZIzX.mjs");
var getOrganizerEventsForCheckin = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("2556c9da40d779bc26c8c83f5f82230f0baf7b900e6f5f1351a275a3dad89f25"));
var Route = createFileRoute("/organizer/checkin")({
  head: () => ({
    meta: [
      { title: "Event Check-In | DETTYCONNECT" },
      {
        name: "description",
        content: "Use the DETTYCONNECT organizer check-in tools for event entry validation.",
      },
      {
        property: "og:title",
        content: "Event Check-In | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Use the DETTYCONNECT organizer check-in tools for event entry validation.",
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
export { getOrganizerEventsForCheckin as n, Route as t };
