import { t as supabase } from "./_ssr/client-SAOWSTXM.mjs";
import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./_ssr/createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_orderId-Rlr3paSH.js
var $$splitComponentImporter = () => import("./_orderId-D6SCiGok.mjs");
var getOrderForCheckout = createServerFn({ method: "GET" })
  .validator((orderId) => orderId)
  .handler(createSsrRpc("decfa7fd44cea19596aa1f135bcdc1b762ce03672e6cfb68dd63ace2acc2fde4"));
var initializePaystackPayment = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("d45c23fefc651b6cf07b429941bd2131a57b4862a6ca0533149b6c8b004c4ce0"));
var Route = createFileRoute("/checkout/$orderId")({
  head: () => ({
    meta: [
      { title: "Ticket Checkout | DETTYCONNECT" },
      {
        name: "description",
        content: "Review your event order and continue through the DETTYCONNECT checkout flow.",
      },
      {
        property: "og:title",
        content: "Ticket Checkout | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Review your event order and continue through the DETTYCONNECT checkout flow.",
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
export { getOrderForCheckout as n, initializePaystackPayment as r, Route as t };
