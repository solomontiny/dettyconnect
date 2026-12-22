import {
  _ as lazyRouteComponent,
  v as createFileRoute,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-CxJ5JQvp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-r_ZkNSgL.js
var $$splitComponentImporter = () => import("./signup-Czbx6vTF.mjs");
var signUp = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createSsrRpc("12411943c0c0ec305a1a5281923616e80ec45200001053a55ab10dc2113b10de"));
var Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create an Account | DETTYCONNECT" },
      {
        name: "description",
        content: "Create a DETTYCONNECT account to explore events and manage your tickets.",
      },
      {
        property: "og:title",
        content: "Create an Account | DETTYCONNECT",
      },
      {
        property: "og:description",
        content: "Create a DETTYCONNECT account to explore events and manage your tickets.",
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
export { signUp as n, Route as t };
