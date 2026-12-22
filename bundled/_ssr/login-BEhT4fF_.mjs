import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BEhT4fF_.js
var signIn_createServerFn_handler = createServerRpc(
  {
    id: "7ce5c490a763baa3da14901117758f776987461540318261948e5738f41b4049",
    name: "signIn",
    filename: "src/routes/login.tsx",
  },
  (opts) => signIn.__executeServer(opts),
);
var signIn = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(signIn_createServerFn_handler, async ({ data }) => {
    const { email, password } = data;
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return {
      user: authData.user,
      session: authData.session,
    };
  });
//#endregion
export { signIn_createServerFn_handler };
