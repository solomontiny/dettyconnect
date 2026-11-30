import { or as object, ur as string } from "../_libs/@better-auth/core+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { i as hashPassword$1, n as getAuth } from "./auth-DgM2IuvO.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/signup.server-BNwhqZ42.js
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
	if (!db) throw new Error("Database not configured");
	const passwordHash = await hashPassword$1(data.password);
	const sessionToken = crypto.randomUUID();
	const verificationToken = crypto.randomUUID();
	const sessionExpiresAt = new Date(Date.now() + 2592e6);
	const verificationExpiresAt = new Date(Date.now() + 864e5);
	const result = await db.execute(sql`
      SELECT * FROM register_user_with_profile(
        ${data.email},
        ${passwordHash},
        ${data.name},
        ${sessionToken},
        ${sessionExpiresAt.toISOString()},
        ${verificationToken},
        ${verificationExpiresAt.toISOString()}
      )
    `);
	if (!result.rows[0]) throw new Error("Registration failed");
	const row = result.rows[0];
	const userId = row["user_id"];
	const profileId = row["profile_id"];
	const returnedSessionToken = row["session_token"];
	const returnedVerificationToken = row["verification_token"];
	const secret = (await getAuth()).options?.secret ?? processModule.env["BETTER_AUTH_SECRET"] ?? "";
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey("raw", encoder.encode(secret), {
		name: "HMAC",
		hash: "SHA-256"
	}, false, ["sign"]);
	const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(returnedSessionToken));
	const cookieValue = `__Secure-better-auth.session_token=${`${returnedSessionToken}.${Array.from(new Uint8Array(signature)).map((b) => b.toString(16).padStart(2, "0")).join("")}`}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000; Secure`;
	return {
		user: {
			id: userId,
			name: data.name,
			email: data.email,
			emailVerified: false,
			createdAt: /* @__PURE__ */ new Date(),
			updatedAt: /* @__PURE__ */ new Date()
		},
		session: {
			id: crypto.randomUUID(),
			token: returnedSessionToken,
			expiresAt: sessionExpiresAt,
			userId,
			createdAt: /* @__PURE__ */ new Date(),
			updatedAt: /* @__PURE__ */ new Date()
		},
		verificationToken: returnedVerificationToken,
		profileId,
		setCookie: cookieValue
	};
});
//#endregion
export { signUp_createServerFn_handler };
