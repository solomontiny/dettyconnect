globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/dettyconnect-logo-reveal.gif": {
		"type": "image/gif",
		"etag": "\"26679-BjBWPciCWd+1pxCwrQiyBJ3Xh4k\"",
		"mtime": "2026-11-30T06:54:37.032Z",
		"size": 157305,
		"path": "../public/dettyconnect-logo-reveal.gif"
	},
	"/DETTYCONNECT-logo-transparent.png": {
		"type": "image/png",
		"etag": "\"4b0-NarF+TrPStsU79MM4lA1veoamzg\"",
		"mtime": "2026-11-25T06:43:51.491Z",
		"size": 1200,
		"path": "../public/DETTYCONNECT-logo-transparent.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-11-19T10:39:53.704Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"79a-7YdPODJ8Ml40lb/CMQk+YlzuAy4\"",
		"mtime": "2026-11-26T07:57:39.445Z",
		"size": 1946,
		"path": "../public/favicon.png"
	},
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"58d4-3dpcWZT7r6yqty39cBmAk7qZxpA\"",
		"mtime": "2026-12-01T11:07:51.704Z",
		"size": 22740,
		"path": "../public/.vite/manifest.json"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-11-19T10:39:53.871Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/images/event-01-hype-18-dec-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"f965-jtTs85gfw4GZxePuHvDSn3z74DA\"",
		"mtime": "2026-11-30T06:54:37.147Z",
		"size": 63845,
		"path": "../public/images/event-01-hype-18-dec-2026.jpg"
	},
	"/images/event-02-dj-thinez-24-dec-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"7b7c-SfTuaK3IaHgbsaG2/2C1X3PFgEY\"",
		"mtime": "2026-11-30T06:54:37.216Z",
		"size": 31612,
		"path": "../public/images/event-02-dj-thinez-24-dec-2026.jpg"
	},
	"/images/event-04-trademark-cebu-28-dec.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1a2-YhtfwGqW9ppDh2EkbUjAiQ3EVQI\"",
		"mtime": "2026-11-30T06:54:37.294Z",
		"size": 53666,
		"path": "../public/images/event-04-trademark-cebu-28-dec.jpg"
	},
	"/images/event-05-lagos-dec-18-to-30-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-11-30T06:54:37.336Z",
		"size": 47966,
		"path": "../public/images/event-05-lagos-dec-18-to-30-2026.jpg"
	},
	"/images/event-03-tongba-christmas-25-dec-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"df9d-WJiAXg8GMwtdL932Eb/eFRwhty8\"",
		"mtime": "2026-11-30T06:54:37.258Z",
		"size": 57245,
		"path": "../public/images/event-03-tongba-christmas-25-dec-2026.jpg"
	},
	"/assets/account-BeO-yTYr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c3-sGSelSVw0nMXE114UbZf542/qHM\"",
		"mtime": "2026-12-01T11:07:51.506Z",
		"size": 10435,
		"path": "../public/assets/account-BeO-yTYr.js"
	},
	"/assets/admin-BQXb8GYg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4363-+wX7ZbIbDPFYWRv7aS1Pdp1+hzw\"",
		"mtime": "2026-12-01T11:07:51.507Z",
		"size": 17251,
		"path": "../public/assets/admin-BQXb8GYg.js"
	},
	"/assets/AnimatePresence-BZmct6t0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1384-rihvHPynpitGKM4QbnZhWPL5nkM\"",
		"mtime": "2026-12-01T11:07:51.499Z",
		"size": 4996,
		"path": "../public/assets/AnimatePresence-BZmct6t0.js"
	},
	"/assets/apply-ByamSbCc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1057-iJ10zruy5MZvKNikNjnci3Z/RNg\"",
		"mtime": "2026-12-01T11:07:51.512Z",
		"size": 4183,
		"path": "../public/assets/apply-ByamSbCc.js"
	},
	"/assets/arrow-left-CoyeEjb2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-F8fW7/dK7uOypJDqfiH5Lh1G7x0\"",
		"mtime": "2026-12-01T11:07:51.514Z",
		"size": 153,
		"path": "../public/assets/arrow-left-CoyeEjb2.js"
	},
	"/assets/arrow-right-Bm_lPUII.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-aPvdPv+NbjRLkr8WAA6ydUVjGrw\"",
		"mtime": "2026-12-01T11:07:51.515Z",
		"size": 153,
		"path": "../public/assets/arrow-right-Bm_lPUII.js"
	},
	"/assets/auth-BuvwCq7Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65115-aqb4txUJbYroCXW3o4JSLXb14kQ\"",
		"mtime": "2026-12-01T11:07:51.517Z",
		"size": 413973,
		"path": "../public/assets/auth-BuvwCq7Y.js"
	},
	"/images/detty-december-stage.png": {
		"type": "image/png",
		"etag": "\"1b458c-l3sroFAchQRPfbwnJU25m9uoLho\"",
		"mtime": "2026-11-19T10:39:53.770Z",
		"size": 1787276,
		"path": "../public/images/detty-december-stage.png"
	},
	"/images/hero-crowd-02.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b458c-l3sroFAchQRPfbwnJU25m9uoLho\"",
		"mtime": "2026-11-30T13:28:13.802Z",
		"size": 1787276,
		"path": "../public/images/hero-crowd-02.jpg"
	},
	"/assets/badge-grnYWi_P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"251c-31HVqzuUVMItj2yOuQRjmsScWD8\"",
		"mtime": "2026-12-01T11:07:51.521Z",
		"size": 9500,
		"path": "../public/assets/badge-grnYWi_P.js"
	},
	"/assets/button-DQMZsxJU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514-a5kJubFoE/6pysmuKjLRAEQ8uEI\"",
		"mtime": "2026-12-01T11:07:51.525Z",
		"size": 1300,
		"path": "../public/assets/button-DQMZsxJU.js"
	},
	"/assets/card-DIZj0DTA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42e-yZIdCCCzvkfe3rqb8HH3B919fCM\"",
		"mtime": "2026-12-01T11:07:51.530Z",
		"size": 1070,
		"path": "../public/assets/card-DIZj0DTA.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-12-01T11:07:51.523Z",
		"size": 23477,
		"path": "../public/assets/browser-Bg25_sDh.js"
	},
	"/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"716-VXn7odv7DI4z4oj1xWcjxo01t4g\"",
		"mtime": "2026-12-01T11:07:51.525Z",
		"size": 1814,
		"path": "../public/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js"
	},
	"/assets/circle-check-big-DeCtEYFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-CA158PQ3yfBjlZ4XUCnFFICRQSs\"",
		"mtime": "2026-12-01T11:07:51.537Z",
		"size": 379,
		"path": "../public/assets/circle-check-big-DeCtEYFJ.js"
	},
	"/assets/checkin-Cj-pAWDf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d6-F0iA47uKIvjtgPmc85GdIh4YqSg\"",
		"mtime": "2026-12-01T11:07:51.537Z",
		"size": 9686,
		"path": "../public/assets/checkin-Cj-pAWDf.js"
	},
	"/assets/clock-B5crTOjG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-g8jzzbzqh6hbzwYrJ7f59F4KQBk\"",
		"mtime": "2026-12-01T11:07:51.571Z",
		"size": 157,
		"path": "../public/assets/clock-B5crTOjG.js"
	},
	"/assets/compiled-query-Chk-cBhE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-reyPWfAZYpyWe15w5RLW5ggMksM\"",
		"mtime": "2026-12-01T11:07:51.572Z",
		"size": 187,
		"path": "../public/assets/compiled-query-Chk-cBhE.js"
	},
	"/assets/discover-B2RHnDC7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2330-JNMoPyRgiUe0Bu0Kd32qqGRHUto\"",
		"mtime": "2026-12-01T11:07:51.584Z",
		"size": 9008,
		"path": "../public/assets/discover-B2RHnDC7.js"
	},
	"/assets/dist-BQ7nV64t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-BnqmQ9aHK1ynXysLSZg/zDLThrY\"",
		"mtime": "2026-12-01T11:07:51.585Z",
		"size": 707,
		"path": "../public/assets/dist-BQ7nV64t.js"
	},
	"/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd1-uxKSBef2yP3qnSgDEenz+8fDwNo\"",
		"mtime": "2026-12-01T11:07:51.575Z",
		"size": 3025,
		"path": "../public/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js"
	},
	"/assets/db-http-HiILcbo3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"289-MWtDW6NBBl7GR6o+JBRK1lKl3fA\"",
		"mtime": "2026-12-01T11:07:51.578Z",
		"size": 649,
		"path": "../public/assets/db-http-HiILcbo3.js"
	},
	"/assets/dist-BWIo8vEe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d29-SkZrfXtjTGRWSQ0YQ1flhsVh5s8\"",
		"mtime": "2026-12-01T11:07:51.588Z",
		"size": 7465,
		"path": "../public/assets/dist-BWIo8vEe.js"
	},
	"/assets/dist-C6fb0JWf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1593-T7xAFrtzIG4vwZGPs0nwUaOVpA0\"",
		"mtime": "2026-12-01T11:07:51.591Z",
		"size": 5523,
		"path": "../public/assets/dist-C6fb0JWf.js"
	},
	"/assets/dist-CcITZs7e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ca2-aK0MuQV2hknQi3+uZKDVMCR+6sU\"",
		"mtime": "2026-12-01T11:07:51.597Z",
		"size": 7330,
		"path": "../public/assets/dist-CcITZs7e.js"
	},
	"/assets/dist-KPzeJm8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15dd0-4KBC3SC5DWEBNaY6v29qrGjK320\"",
		"mtime": "2026-12-01T11:07:51.604Z",
		"size": 89552,
		"path": "../public/assets/dist-KPzeJm8c.js"
	},
	"/assets/dist-Mut3cnfy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15193-xcM0MTtqbuVKu1f/2C3+0ASezOY\"",
		"mtime": "2026-12-01T11:07:51.606Z",
		"size": 86419,
		"path": "../public/assets/dist-Mut3cnfy.js"
	},
	"/images/hero-crowd-01.jpg": {
		"type": "image/jpeg",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-30T13:28:13.541Z",
		"size": 2266680,
		"path": "../public/images/hero-crowd-01.jpg"
	},
	"/images/afrobeats-festival.png": {
		"type": "image/png",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-19T10:39:53.735Z",
		"size": 2266680,
		"path": "../public/images/afrobeats-festival.png"
	},
	"/images/lagos-cruise.png": {
		"type": "image/png",
		"etag": "\"236381-hd1VsaNI0K7f/WWyfiMRirrFbFA\"",
		"mtime": "2026-11-19T10:39:53.811Z",
		"size": 2319233,
		"path": "../public/images/lagos-cruise.png"
	},
	"/images/hero-crowd-03.jpg": {
		"type": "image/jpeg",
		"etag": "\"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU\"",
		"mtime": "2026-11-30T13:28:13.891Z",
		"size": 2310206,
		"path": "../public/images/hero-crowd-03.jpg"
	},
	"/images/lagos-rooftop.png": {
		"type": "image/png",
		"etag": "\"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU\"",
		"mtime": "2026-11-19T10:39:53.870Z",
		"size": 2310206,
		"path": "../public/images/lagos-rooftop.png"
	},
	"/assets/dollar-sign-SyrHSH0p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-HWFxS6LGDYJgiQ6bWbTDsoCo7ck\"",
		"mtime": "2026-12-01T11:07:51.607Z",
		"size": 207,
		"path": "../public/assets/dollar-sign-SyrHSH0p.js"
	},
	"/assets/drizzle-orm-yGHsRkfp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"94c-DSYGuI4UqbFlpjerBSEj4xJ7798\"",
		"mtime": "2026-12-01T11:07:51.608Z",
		"size": 2380,
		"path": "../public/assets/drizzle-orm-yGHsRkfp.js"
	},
	"/assets/eye-D4LAue5-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-8bxUmKSGO79oZn3wJwMlJWdAZ44\"",
		"mtime": "2026-12-01T11:07:51.612Z",
		"size": 244,
		"path": "../public/assets/eye-D4LAue5-.js"
	},
	"/assets/es2015-BEEvtXES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5817-GbbT6D9jva995KEPYLYwoQb6AFQ\"",
		"mtime": "2026-12-01T11:07:51.610Z",
		"size": 22551,
		"path": "../public/assets/es2015-BEEvtXES.js"
	},
	"/assets/factory-8yMEJciv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bbc7-B30+bfq433qw1uTe78tQmBklrcc\"",
		"mtime": "2026-12-01T11:07:51.615Z",
		"size": 48071,
		"path": "../public/assets/factory-8yMEJciv.js"
	},
	"/assets/input-TeOG07Tg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271-jH94Al09D2v2FrMvsDIaJPXJfd4\"",
		"mtime": "2026-12-01T11:07:51.619Z",
		"size": 625,
		"path": "../public/assets/input-TeOG07Tg.js"
	},
	"/assets/kysely-adapter-DEomRj3X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d-Zbh9tt5voNbGZ7Im9bWZIu8sJlw\"",
		"mtime": "2026-12-01T11:07:51.621Z",
		"size": 93,
		"path": "../public/assets/kysely-adapter-DEomRj3X.js"
	},
	"/assets/lazyRouteComponent-BngnBVtY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9e-SsfGN53Bnghzvb7Gfm/AZ16rTyI\"",
		"mtime": "2026-12-01T11:07:51.623Z",
		"size": 3742,
		"path": "../public/assets/lazyRouteComponent-BngnBVtY.js"
	},
	"/assets/format-Bz18hgaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U\"",
		"mtime": "2026-12-01T11:07:51.617Z",
		"size": 19258,
		"path": "../public/assets/format-Bz18hgaL.js"
	},
	"/assets/label-BpiXX01B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b1-RdZX+CCK0wZWGRWwbBH7gRkdvds\"",
		"mtime": "2026-12-01T11:07:51.623Z",
		"size": 689,
		"path": "../public/assets/label-BpiXX01B.js"
	},
	"/assets/loader-circle-D7aeIdwb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84-87WfjTYkSsU+7KGu1fUpBk9UEHE\"",
		"mtime": "2026-12-01T11:07:51.624Z",
		"size": 132,
		"path": "../public/assets/loader-circle-D7aeIdwb.js"
	},
	"/assets/login-i3e232iT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1467-BOD99EaMV5sLIjNb2zaWJLaXnsw\"",
		"mtime": "2026-12-01T11:07:51.633Z",
		"size": 5223,
		"path": "../public/assets/login-i3e232iT.js"
	},
	"/assets/index-6yxZiftH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4cfee-2H7WifaRAU7jwBiQYoEd0aQAp2I\"",
		"mtime": "2026-12-01T11:07:51.496Z",
		"size": 315374,
		"path": "../public/assets/index-6yxZiftH.js"
	},
	"/assets/mail-A52PG6Bp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d1-5yMhjLt2acf/pcmoCP2VKbW2rbw\"",
		"mtime": "2026-12-01T11:07:51.634Z",
		"size": 721,
		"path": "../public/assets/mail-A52PG6Bp.js"
	},
	"/assets/map-pin-CXgL3XGl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-1cbLEIChC7D80vzdDECUHRlOwik\"",
		"mtime": "2026-12-01T11:07:51.637Z",
		"size": 451,
		"path": "../public/assets/map-pin-CXgL3XGl.js"
	},
	"/assets/organizer-xGLjObLJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4156-lwhqsxP/lt9FqiEjY80eDYlD+fI\"",
		"mtime": "2026-12-01T11:07:51.639Z",
		"size": 16726,
		"path": "../public/assets/organizer-xGLjObLJ.js"
	},
	"/assets/node-sqlite-dialect-UkBxpRTJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"715-MAMHXkZ77G8VXrJl/D2jhBYtctw\"",
		"mtime": "2026-12-01T11:07:51.638Z",
		"size": 1813,
		"path": "../public/assets/node-sqlite-dialect-UkBxpRTJ.js"
	},
	"/assets/paystack-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-01T11:07:51.641Z",
		"size": 48,
		"path": "../public/assets/paystack-CAIeH5mq.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-01T11:07:51.644Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/profile-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-01T11:07:51.647Z",
		"size": 48,
		"path": "../public/assets/profile-CAIeH5mq.js"
	},
	"/assets/proxy-DtUnm4bu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b5f-36ot+ZS979EVxfTM4miVJLLCmmk\"",
		"mtime": "2026-12-01T11:07:51.650Z",
		"size": 138079,
		"path": "../public/assets/proxy-DtUnm4bu.js"
	},
	"/assets/react-dom-CLvLRe_A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dff-7xb+6qsD3GU3PPNHA5bYH55zv+k\"",
		"mtime": "2026-12-01T11:07:51.653Z",
		"size": 3583,
		"path": "../public/assets/react-dom-CLvLRe_A.js"
	},
	"/assets/roles-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-01T11:07:51.653Z",
		"size": 48,
		"path": "../public/assets/roles-CAIeH5mq.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-01T11:07:51.655Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/routes-D9UhfJW3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41ee-TGh6VgG5ig6jrJp8hyIqKx7aU0w\"",
		"mtime": "2026-12-01T11:07:51.657Z",
		"size": 16878,
		"path": "../public/assets/routes-D9UhfJW3.js"
	},
	"/assets/schema-D5ySBuTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d15-1lCKPF3s6pbPgFUx5gbF1SX4NIU\"",
		"mtime": "2026-12-01T11:07:51.659Z",
		"size": 220437,
		"path": "../public/assets/schema-D5ySBuTR.js"
	},
	"/assets/schemas-BEoIlRg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165fc-/3I9Y1RwYNRLpT/AztcBM+SKNnw\"",
		"mtime": "2026-12-01T11:07:51.660Z",
		"size": 91644,
		"path": "../public/assets/schemas-BEoIlRg8.js"
	},
	"/assets/select-Dn9kKkAr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd56-J9N3KuZF3efaiFJeat2St9LIF6Q\"",
		"mtime": "2026-12-01T11:07:51.663Z",
		"size": 48470,
		"path": "../public/assets/select-Dn9kKkAr.js"
	},
	"/assets/separator-BR6PERcW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"355-xQTK87fxbirJAYVFJEoGELds3OE\"",
		"mtime": "2026-12-01T11:07:51.666Z",
		"size": 853,
		"path": "../public/assets/separator-BR6PERcW.js"
	},
	"/assets/shield-Bc1OPtrS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104-gl259nQAeJFAU5LccWvsHlqGM8E\"",
		"mtime": "2026-12-01T11:07:51.667Z",
		"size": 260,
		"path": "../public/assets/shield-Bc1OPtrS.js"
	},
	"/assets/signup-BW45glR9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e9-wazZ1YAPXjUhByrFoxnrSbMT0vQ\"",
		"mtime": "2026-12-01T11:07:51.670Z",
		"size": 5865,
		"path": "../public/assets/signup-BW45glR9.js"
	},
	"/assets/sparkles-BxCIuczv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e2-eCmCcqz6hYyMyxpkDw7JSpRTKik\"",
		"mtime": "2026-12-01T11:07:51.671Z",
		"size": 482,
		"path": "../public/assets/sparkles-BxCIuczv.js"
	},
	"/assets/sonner-CcA8YHd5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8121-QazPtB9kzPL3cG0HUz6xkm1xcZY\"",
		"mtime": "2026-12-01T11:07:51.671Z",
		"size": 33057,
		"path": "../public/assets/sonner-CcA8YHd5.js"
	},
	"/assets/star-BuxwlSZV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc-CTmpRKVH2F1v9lpxXaerdaRRMDI\"",
		"mtime": "2026-12-01T11:07:51.691Z",
		"size": 460,
		"path": "../public/assets/star-BuxwlSZV.js"
	},
	"/assets/sql-CMGg4CFX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e6-POkpIEBmTFVx6I9K85dAbm216WE\"",
		"mtime": "2026-12-01T11:07:51.673Z",
		"size": 13542,
		"path": "../public/assets/sql-CMGg4CFX.js"
	},
	"/assets/sqlite-adapter-CPHI1FSV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-x0f11wuT6Err4znqm5dTsy8fSP8\"",
		"mtime": "2026-12-01T11:07:51.686Z",
		"size": 1015,
		"path": "../public/assets/sqlite-adapter-CPHI1FSV.js"
	},
	"/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c510-/7XIAtyMaemN0ayR59faYzGixaM\"",
		"mtime": "2026-12-01T11:07:51.689Z",
		"size": 115984,
		"path": "../public/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js"
	},
	"/assets/tabs-CZHlkMeV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d55-Z4NbBjCweaFw2qYyY6ml+Esh/ys\"",
		"mtime": "2026-12-01T11:07:51.692Z",
		"size": 7509,
		"path": "../public/assets/tabs-CZHlkMeV.js"
	},
	"/assets/textarea-C6FBoTNQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-YpdH/fMH8mhqr+Bkx2knlL8HdKY\"",
		"mtime": "2026-12-01T11:07:51.698Z",
		"size": 857,
		"path": "../public/assets/textarea-C6FBoTNQ.js"
	},
	"/assets/useMatch-DXLhlvoV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"237-KH5spAMmnkpPaLPsUy+Zp21arRk\"",
		"mtime": "2026-12-01T11:07:51.700Z",
		"size": 567,
		"path": "../public/assets/useMatch-DXLhlvoV.js"
	},
	"/assets/styles-Ce8TEYVs.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a8c7-dhBl7pNC0NvozPoj15liInCO8lU\"",
		"mtime": "2026-12-01T11:07:51.703Z",
		"size": 108743,
		"path": "../public/assets/styles-Ce8TEYVs.css"
	},
	"/assets/verify-D-IYA9me.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9ed-FhmUSqGWkkxYqLJReD3Qf9dUxxI\"",
		"mtime": "2026-12-01T11:07:51.701Z",
		"size": 2541,
		"path": "../public/assets/verify-D-IYA9me.js"
	},
	"/assets/_orderId-C5nJx4DM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fdf-MdsnPsvbfqsYCu1Ii4uPIXarSSg\"",
		"mtime": "2026-12-01T11:07:51.502Z",
		"size": 8159,
		"path": "../public/assets/_orderId-C5nJx4DM.js"
	},
	"/assets/_-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-01T11:07:51.500Z",
		"size": 48,
		"path": "../public/assets/_-CAIeH5mq.js"
	},
	"/assets/_slug-KGK2DOMi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"285d-5ERTnc5JYtknMU6l8Q9OiCmPH8k\"",
		"mtime": "2026-12-01T11:07:51.503Z",
		"size": 10333,
		"path": "../public/assets/_slug-KGK2DOMi.js"
	},
	"/assets/_ticketId-DzHN7HPG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28fe-qJV6PRYkQfvSq49HTQI10RVcPRo\"",
		"mtime": "2026-12-01T11:07:51.505Z",
		"size": 10494,
		"path": "../public/assets/_ticketId-DzHN7HPG.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_rH7_m6 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_rH7_m6
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
