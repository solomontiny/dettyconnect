import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_ticketId-CIQeKRse.js
var $$splitComponentImporter = () => import("./_ticketId-B9fbsCyF.mjs");
var getTicketDetails = createServerFn({ method: "GET" })
  .validator((ticketId) => ticketId)
  .handler(createSsrRpc("2b8005e323723833d1a18b5104ba68d635b11460c7ddf5b4ab1376317945bec7"));
var Route = createFileRoute("/tickets/$ticketId")({
  head: () => ({
    meta: [
      { title: "Ticket Details | DETTYCONNECT" },
      {
        name: "description",
        content: "View your DETTYCONNECT event ticket and its current status.",
      },
      {
        property: "og:title",
        content: "Ticket Details | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "View your DETTYCONNECT event ticket and its current status.",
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
export { getTicketDetails as n, Route as t };
