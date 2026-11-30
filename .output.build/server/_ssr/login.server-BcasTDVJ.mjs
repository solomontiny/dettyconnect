import { or as object, ur as string } from "../_libs/@better-auth/core+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { n as getAuth } from "./auth-DgM2IuvO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login.server-BcasTDVJ.js
var signIn_createServerFn_handler = createServerRpc({
	id: "6ec10acd13939bfbc2bedc9239b5f7fb3e67baf3ac1249fe95fbb80af069af4e",
	name: "signIn",
	filename: "src/routes/login.server.ts"
}, (opts) => signIn.__executeServer(opts));
var signIn = createServerFn({ method: "POST" }).validator(object({
	email: string().email(),
	password: string()
})).handler(signIn_createServerFn_handler, async ({ data }) => {
	return await (await getAuth()).api.signInEmail({ body: {
		email: data.email,
		password: data.password
	} });
});
//#endregion
export { signIn_createServerFn_handler };
