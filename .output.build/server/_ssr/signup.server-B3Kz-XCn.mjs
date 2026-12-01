import { nr as object, or as string } from "../_libs/@better-auth/core+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { t as getRequest } from "./request-response-B7GxCXoC.mjs";
import { n as getAuth } from "./auth-xSlx0h3c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup.server-B3Kz-XCn.js
var signUp_createServerFn_handler = createServerRpc({
	id: "b1c6f9365ecee00bae9e53d48d9c298b3ac161c72d014bb8f4af26bca0010573",
	name: "signUp",
	filename: "src/routes/signup.server.ts"
}, (opts) => signUp.__executeServer(opts));
var signUp = createServerFn({ method: "POST" }).validator(object({
	email: string().email(),
	password: string().min(8),
	name: string().min(1)
})).handler(signUp_createServerFn_handler, async ({ data }) => {
	const request = getRequest();
	const result = await (await getAuth(request)).api.signUpEmail({ body: {
		email: data.email,
		password: data.password,
		name: data.name
	} });
	if (!result.user) throw new Error("Registration failed");
	const userId = result.user.id;
	if (db) try {
		const profileResult = await db.execute(sql`
          INSERT INTO profiles (id, full_name)
          VALUES (gen_random_uuid(), ${data.name})
          RETURNING id
        `);
		if (profileResult.rows[0]) {
			const profileId = profileResult.rows[0]["id"];
			await db.execute(sql`
            INSERT INTO user_profile_map (user_id, profile_id)
            VALUES (${userId}, ${profileId})
            ON CONFLICT (user_id) DO NOTHING
          `);
			await db.execute(sql`
            INSERT INTO user_roles (user_id, role)
            VALUES (${profileId}, 'customer')
            ON CONFLICT (user_id, role) DO NOTHING
          `);
		}
	} catch (error) {
		console.error("[signup] Failed to create profile/roles:", error);
	}
	return result;
});
//#endregion
export { signUp_createServerFn_handler };
