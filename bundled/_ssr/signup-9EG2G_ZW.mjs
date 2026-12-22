import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-9EG2G_ZW.js
var signUp_createServerFn_handler = createServerRpc(
  {
    id: "12411943c0c0ec305a1a5281923616e80ec45200001053a55ab10dc2113b10de",
    name: "signUp",
    filename: "src/routes/signup.tsx",
  },
  (opts) => signUp.__executeServer(opts),
);
var signUp = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(signUp_createServerFn_handler, async ({ data }) => {
    const { email, password, fullName } = data;
    const { data: authData, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw error;
    return {
      user: authData.user,
      session: authData.session,
    };
  });
//#endregion
export { signUp_createServerFn_handler };
