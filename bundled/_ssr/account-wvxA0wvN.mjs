import { t as supabase } from "./client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-wvxA0wvN.js
var $$splitComponentImporter = () => import("./account-C9rGTOmz.mjs");
var getUserTickets = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("571c9cae95b27366066bfca711e39aa9fe9ec5c6c445d99748c95f4ad1c9d878"));
var getUserOrders = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("b326155ce7a369db8323cf46b36d593a92beef4e2ef970daf96dfd297c10bc76"));
var getUserProfile = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(createSsrRpc("0bac04e88ddd5aac89dcbc7f1550c00d68bebeba3c0e2656aa3ab54d098168eb"));
var Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Tickets & Account | DETTYCONNECT" },
      {
        name: "description",
        content: "Review your DETTYCONNECT account, orders, and ticket details.",
      },
      {
        property: "og:title",
        content: "My Tickets & Account | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Review your DETTYCONNECT account, orders, and ticket details.",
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
export { getUserTickets as i, getUserOrders as n, getUserProfile as r, Route as t };
