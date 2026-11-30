import { n as __exportAll } from "../_runtime.mjs";
import { t as drizzle } from "../_libs/drizzle-orm.mjs";
import { n as schema_exports, t as __exportAll$1 } from "./schema-BCVnbKmK.mjs";
import { n as ps } from "../_libs/neondatabase__serverless.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/db-http-Dm812Ax9.js
var db_http_Dm812Ax9_exports = /* @__PURE__ */ __exportAll({
	n: () => db_http_exports,
	t: () => db
});
var db_http_exports = /* @__PURE__ */ __exportAll$1({ db: () => db });
var dbInstance = null;
var sqlClientInstance = null;
function getDatabaseUrl() {
	const env = globalThis.__env__;
	if (typeof globalThis !== "undefined" && env?.["DATABASE_URL"]) return env["DATABASE_URL"];
	return processModule.env["DATABASE_URL"];
}
function ensureDbInitialized() {
	if (dbInstance) return dbInstance;
	const databaseUrl = getDatabaseUrl();
	if (!databaseUrl) return null;
	sqlClientInstance = ps(databaseUrl);
	dbInstance = drizzle(sqlClientInstance, { schema: schema_exports });
	return dbInstance;
}
var db = new Proxy({}, { get(_target, prop) {
	const initialized = ensureDbInitialized();
	if (!initialized) throw new Error("DATABASE_URL not configured. Set it in your environment variables.");
	return initialized[prop];
} });
new Proxy({}, { get(_target, prop) {
	if (!sqlClientInstance) {
		const databaseUrl = getDatabaseUrl();
		if (!databaseUrl) throw new Error("DATABASE_URL not configured. Set it in your environment variables.");
		sqlClientInstance = ps(databaseUrl);
	}
	return sqlClientInstance[prop];
} });
//#endregion
export { db_http_Dm812Ax9_exports as n, db as t };
