import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-BOg0i19Y.js
var $$splitComponentImporter = () => import("./apply-B8pwWJmA.mjs");
var applyOrganizer = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("7e7e0c85f95e13391fdec4e65c92eb79ca7aa5df1319c17f4ea8bb5be0c5c68d"));
var Route = createFileRoute("/organizer/apply")({
  head: () => ({
    meta: [
      { title: "Become an Organizer | DETTYCONNECT" },
      {
        name: "description",
        content: "Apply to host and manage events with DETTYCONNECT.",
      },
      {
        property: "og:title",
        content: "Become an Organizer | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Apply to host and manage events with DETTYCONNECT.",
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
  },
});
//#endregion
export { applyOrganizer as n, Route as t };
