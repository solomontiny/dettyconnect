import { nr as object, or as string } from "../_libs/@better-auth/core+[...].mjs";
import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as createSsrRpc } from "./createSsrRpc-Bo2h_nEM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-gz2UDY3j.js
var $$splitComponentImporter = () => import("./discover-BunPSWaH.mjs");
var discoverSearchSchema = object({
	q: string().optional(),
	category: string().optional(),
	date_from: string().optional(),
	date_to: string().optional(),
	city: string().optional(),
	featured: string().optional(),
	page: string().optional(),
	limit: string().optional()
});
var getEvents = createServerFn({ method: "GET" }).validator((search) => search).handler(createSsrRpc("7b2905a546f8c778ef20f30efda13ab02a6aedd5a719120322513c5278b08377"));
var getCategories = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("df1963b585485b42ce7a0ce86ea62303195e9958aaf62acb68a28d280c024ba3"));
var getCities = createServerFn({ method: "GET" }).validator((_) => {}).handler(createSsrRpc("64c14dc07526fe46f00bf98af0411cb915065ec6f34510c4f6f5d59c1f28ee0f"));
var Route = createFileRoute("/discover")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: discoverSearchSchema
});
//#endregion
export { getEvents as i, getCategories as n, getCities as r, Route as t };
