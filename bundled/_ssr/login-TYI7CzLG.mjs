import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-TYI7CzLG.js
var $$splitComponentImporter = () => import("./login-DoR9R8BH.mjs");
var signIn = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("7ce5c490a763baa3da14901117758f776987461540318261948e5738f41b4049"));
var Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In | DETTYCONNECT" },
      {
        name: "description",
        content: "Sign in to manage your DETTYCONNECT events, bookings, and tickets.",
      },
      {
        property: "og:title",
        content: "Sign In | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Sign in to manage your DETTYCONNECT events, bookings, and tickets.",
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
});
//#endregion
export { signIn as n, Route as t };
