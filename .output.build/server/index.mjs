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
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-11-19T10:39:53.704Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/DETTYCONNECT-logo-transparent.png": {
		"type": "image/png",
		"etag": "\"4b0-NarF+TrPStsU79MM4lA1veoamzg\"",
		"mtime": "2026-11-25T06:43:51.491Z",
		"size": 1200,
		"path": "../public/DETTYCONNECT-logo-transparent.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"79a-7YdPODJ8Ml40lb/CMQk+YlzuAy4\"",
		"mtime": "2026-11-26T07:57:39.445Z",
		"size": 1946,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-11-19T10:39:53.871Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/dettyconnect-logo-reveal.gif": {
		"type": "image/gif",
		"etag": "\"26679-BjBWPciCWd+1pxCwrQiyBJ3Xh4k\"",
		"mtime": "2026-11-30T06:54:37.032Z",
		"size": 157305,
		"path": "../public/dettyconnect-logo-reveal.gif"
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
	"/images/event-03-tongba-christmas-25-dec-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"df9d-WJiAXg8GMwtdL932Eb/eFRwhty8\"",
		"mtime": "2026-11-30T06:54:37.258Z",
		"size": 57245,
		"path": "../public/images/event-03-tongba-christmas-25-dec-2026.jpg"
	},
	"/images/event-05-lagos-dec-18-to-30-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-11-30T06:54:37.336Z",
		"size": 47966,
		"path": "../public/images/event-05-lagos-dec-18-to-30-2026.jpg"
	},
	"/assets/account-DSDBi8iA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c3-OzADXUTu1tsnUdjqz08fuvyacUA\"",
		"mtime": "2026-12-02T00:46:59.085Z",
		"size": 10435,
		"path": "../public/assets/account-DSDBi8iA.js"
	},
	"/assets/admin-LRZ-xEcU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4363-wYZk/2D+r65EBXjbCbfGdIjZQDs\"",
		"mtime": "2026-12-02T00:46:59.087Z",
		"size": 17251,
		"path": "../public/assets/admin-LRZ-xEcU.js"
	},
	"/assets/apply-DRCurkEP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1057-UPXhxcuQIIktG1jatjXGjUg8VFI\"",
		"mtime": "2026-12-02T00:46:59.091Z",
		"size": 4183,
		"path": "../public/assets/apply-DRCurkEP.js"
	},
	"/assets/badge-ZvQ1ZsHJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"251c-DiwTsWu1z7wBlaiu5gC/+Qc94yE\"",
		"mtime": "2026-12-02T00:46:59.101Z",
		"size": 9500,
		"path": "../public/assets/badge-ZvQ1ZsHJ.js"
	},
	"/assets/auth-zoUx9Nvx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65137-lZFu31AlTYc1NJyMstLcYY/lY+Y\"",
		"mtime": "2026-12-02T00:46:59.099Z",
		"size": 414007,
		"path": "../public/assets/auth-zoUx9Nvx.js"
	},
	"/assets/arrow-right-Bm_lPUII.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-aPvdPv+NbjRLkr8WAA6ydUVjGrw\"",
		"mtime": "2026-12-02T00:46:59.098Z",
		"size": 153,
		"path": "../public/assets/arrow-right-Bm_lPUII.js"
	},
	"/assets/arrow-left-CoyeEjb2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-F8fW7/dK7uOypJDqfiH5Lh1G7x0\"",
		"mtime": "2026-12-02T00:46:59.093Z",
		"size": 153,
		"path": "../public/assets/arrow-left-CoyeEjb2.js"
	},
	"/assets/AnimatePresence-BZmct6t0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1384-rihvHPynpitGKM4QbnZhWPL5nkM\"",
		"mtime": "2026-12-02T00:46:59.038Z",
		"size": 4996,
		"path": "../public/assets/AnimatePresence-BZmct6t0.js"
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
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-12-02T00:46:59.102Z",
		"size": 23477,
		"path": "../public/assets/browser-Bg25_sDh.js"
	},
	"/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"716-VXn7odv7DI4z4oj1xWcjxo01t4g\"",
		"mtime": "2026-12-02T00:46:59.104Z",
		"size": 1814,
		"path": "../public/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js"
	},
	"/assets/button-DQMZsxJU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514-a5kJubFoE/6pysmuKjLRAEQ8uEI\"",
		"mtime": "2026-12-02T00:46:59.107Z",
		"size": 1300,
		"path": "../public/assets/button-DQMZsxJU.js"
	},
	"/assets/checkin-D2QxAyoz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d6-xhtFYTtBmEyfKA+wLU8BulNmQyE\"",
		"mtime": "2026-12-02T00:46:59.114Z",
		"size": 9686,
		"path": "../public/assets/checkin-D2QxAyoz.js"
	},
	"/assets/card-DIZj0DTA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42e-yZIdCCCzvkfe3rqb8HH3B919fCM\"",
		"mtime": "2026-12-02T00:46:59.110Z",
		"size": 1070,
		"path": "../public/assets/card-DIZj0DTA.js"
	},
	"/assets/circle-check-big-DeCtEYFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-CA158PQ3yfBjlZ4XUCnFFICRQSs\"",
		"mtime": "2026-12-02T00:46:59.115Z",
		"size": 379,
		"path": "../public/assets/circle-check-big-DeCtEYFJ.js"
	},
	"/assets/compiled-query-Chk-cBhE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-reyPWfAZYpyWe15w5RLW5ggMksM\"",
		"mtime": "2026-12-02T00:46:59.125Z",
		"size": 187,
		"path": "../public/assets/compiled-query-Chk-cBhE.js"
	},
	"/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd1-uxKSBef2yP3qnSgDEenz+8fDwNo\"",
		"mtime": "2026-12-02T00:46:59.126Z",
		"size": 3025,
		"path": "../public/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js"
	},
	"/assets/db-http-HiILcbo3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"289-MWtDW6NBBl7GR6o+JBRK1lKl3fA\"",
		"mtime": "2026-12-02T00:46:59.127Z",
		"size": 649,
		"path": "../public/assets/db-http-HiILcbo3.js"
	},
	"/assets/discover-CQP07ckY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2330-e0otAaVQlX3U8WJRTWs9daI+Bmw\"",
		"mtime": "2026-12-02T00:46:59.128Z",
		"size": 9008,
		"path": "../public/assets/discover-CQP07ckY.js"
	},
	"/assets/clock-B5crTOjG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-g8jzzbzqh6hbzwYrJ7f59F4KQBk\"",
		"mtime": "2026-12-02T00:46:59.123Z",
		"size": 157,
		"path": "../public/assets/clock-B5crTOjG.js"
	},
	"/images/afrobeats-festival.png": {
		"type": "image/png",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-19T10:39:53.735Z",
		"size": 2266680,
		"path": "../public/images/afrobeats-festival.png"
	},
	"/assets/dist-BQ7nV64t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-BnqmQ9aHK1ynXysLSZg/zDLThrY\"",
		"mtime": "2026-12-02T00:46:59.129Z",
		"size": 707,
		"path": "../public/assets/dist-BQ7nV64t.js"
	},
	"/images/hero-crowd-03.jpg": {
		"type": "image/jpeg",
		"etag": "\"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU\"",
		"mtime": "2026-11-30T13:28:13.891Z",
		"size": 2310206,
		"path": "../public/images/hero-crowd-03.jpg"
	},
	"/images/hero-crowd-01.jpg": {
		"type": "image/jpeg",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-30T13:28:13.541Z",
		"size": 2266680,
		"path": "../public/images/hero-crowd-01.jpg"
	},
	"/images/lagos-rooftop.png": {
		"type": "image/png",
		"etag": "\"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU\"",
		"mtime": "2026-11-19T10:39:53.870Z",
		"size": 2310206,
		"path": "../public/images/lagos-rooftop.png"
	},
	"/images/lagos-cruise.png": {
		"type": "image/png",
		"etag": "\"236381-hd1VsaNI0K7f/WWyfiMRirrFbFA\"",
		"mtime": "2026-11-19T10:39:53.811Z",
		"size": 2319233,
		"path": "../public/images/lagos-cruise.png"
	},
	"/assets/dist-C6fb0JWf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1593-T7xAFrtzIG4vwZGPs0nwUaOVpA0\"",
		"mtime": "2026-12-02T00:46:59.132Z",
		"size": 5523,
		"path": "../public/assets/dist-C6fb0JWf.js"
	},
	"/assets/dist-BWIo8vEe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d29-SkZrfXtjTGRWSQ0YQ1flhsVh5s8\"",
		"mtime": "2026-12-02T00:46:59.131Z",
		"size": 7465,
		"path": "../public/assets/dist-BWIo8vEe.js"
	},
	"/assets/dist-CcITZs7e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ca2-aK0MuQV2hknQi3+uZKDVMCR+6sU\"",
		"mtime": "2026-12-02T00:46:59.133Z",
		"size": 7330,
		"path": "../public/assets/dist-CcITZs7e.js"
	},
	"/assets/dist-KPzeJm8c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15dd0-4KBC3SC5DWEBNaY6v29qrGjK320\"",
		"mtime": "2026-12-02T00:46:59.136Z",
		"size": 89552,
		"path": "../public/assets/dist-KPzeJm8c.js"
	},
	"/assets/dist-Mut3cnfy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15193-xcM0MTtqbuVKu1f/2C3+0ASezOY\"",
		"mtime": "2026-12-02T00:46:59.138Z",
		"size": 86419,
		"path": "../public/assets/dist-Mut3cnfy.js"
	},
	"/assets/dollar-sign-SyrHSH0p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-HWFxS6LGDYJgiQ6bWbTDsoCo7ck\"",
		"mtime": "2026-12-02T00:46:59.142Z",
		"size": 207,
		"path": "../public/assets/dollar-sign-SyrHSH0p.js"
	},
	"/assets/drizzle-orm-MgvOCS05.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"94c-kprcbqHnWqGZMXi04ovugLUExSw\"",
		"mtime": "2026-12-02T00:46:59.144Z",
		"size": 2380,
		"path": "../public/assets/drizzle-orm-MgvOCS05.js"
	},
	"/assets/es2015-BEEvtXES.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5817-GbbT6D9jva995KEPYLYwoQb6AFQ\"",
		"mtime": "2026-12-02T00:46:59.146Z",
		"size": 22551,
		"path": "../public/assets/es2015-BEEvtXES.js"
	},
	"/assets/eye-D4LAue5-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-8bxUmKSGO79oZn3wJwMlJWdAZ44\"",
		"mtime": "2026-12-02T00:46:59.147Z",
		"size": 244,
		"path": "../public/assets/eye-D4LAue5-.js"
	},
	"/assets/index-BMtUZTYP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4cfba-7l+6cHOh2Dv7edKqEo+O3h1B3E0\"",
		"mtime": "2026-12-02T00:46:59.037Z",
		"size": 315322,
		"path": "../public/assets/index-BMtUZTYP.js"
	},
	"/assets/factory-8yMEJciv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bbc7-B30+bfq433qw1uTe78tQmBklrcc\"",
		"mtime": "2026-12-02T00:46:59.148Z",
		"size": 48071,
		"path": "../public/assets/factory-8yMEJciv.js"
	},
	"/assets/format-Bz18hgaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U\"",
		"mtime": "2026-12-02T00:46:59.150Z",
		"size": 19258,
		"path": "../public/assets/format-Bz18hgaL.js"
	},
	"/assets/index-BY7M5r4Y.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1af1f-NpCrBxAGKrn1TY/J4PB1pwTXAfg\"",
		"mtime": "2026-12-02T00:46:59.211Z",
		"size": 110367,
		"path": "../public/assets/index-BY7M5r4Y.css"
	},
	"/assets/input-TeOG07Tg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271-jH94Al09D2v2FrMvsDIaJPXJfd4\"",
		"mtime": "2026-12-02T00:46:59.151Z",
		"size": 625,
		"path": "../public/assets/input-TeOG07Tg.js"
	},
	"/assets/kysely-adapter-DEomRj3X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d-Zbh9tt5voNbGZ7Im9bWZIu8sJlw\"",
		"mtime": "2026-12-02T00:46:59.153Z",
		"size": 93,
		"path": "../public/assets/kysely-adapter-DEomRj3X.js"
	},
	"/assets/login-D1ed07NI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1467-TNxyq709WJ2kcRwNzKrCj/OuzPs\"",
		"mtime": "2026-12-02T00:46:59.160Z",
		"size": 5223,
		"path": "../public/assets/login-D1ed07NI.js"
	},
	"/assets/lazyRouteComponent-BngnBVtY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9e-SsfGN53Bnghzvb7Gfm/AZ16rTyI\"",
		"mtime": "2026-12-02T00:46:59.157Z",
		"size": 3742,
		"path": "../public/assets/lazyRouteComponent-BngnBVtY.js"
	},
	"/assets/label-BpiXX01B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b1-RdZX+CCK0wZWGRWwbBH7gRkdvds\"",
		"mtime": "2026-12-02T00:46:59.156Z",
		"size": 689,
		"path": "../public/assets/label-BpiXX01B.js"
	},
	"/assets/loader-circle-D7aeIdwb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84-87WfjTYkSsU+7KGu1fUpBk9UEHE\"",
		"mtime": "2026-12-02T00:46:59.158Z",
		"size": 132,
		"path": "../public/assets/loader-circle-D7aeIdwb.js"
	},
	"/assets/mail-A52PG6Bp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d1-5yMhjLt2acf/pcmoCP2VKbW2rbw\"",
		"mtime": "2026-12-02T00:46:59.161Z",
		"size": 721,
		"path": "../public/assets/mail-A52PG6Bp.js"
	},
	"/assets/map-pin-CXgL3XGl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-1cbLEIChC7D80vzdDECUHRlOwik\"",
		"mtime": "2026-12-02T00:46:59.163Z",
		"size": 451,
		"path": "../public/assets/map-pin-CXgL3XGl.js"
	},
	"/assets/node-sqlite-dialect-UkBxpRTJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"715-MAMHXkZ77G8VXrJl/D2jhBYtctw\"",
		"mtime": "2026-12-02T00:46:59.164Z",
		"size": 1813,
		"path": "../public/assets/node-sqlite-dialect-UkBxpRTJ.js"
	},
	"/assets/organizer-CQ9XYVCR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4156-/lh+scdQwZw+XzG1AGfRT3fMsoU\"",
		"mtime": "2026-12-02T00:46:59.165Z",
		"size": 16726,
		"path": "../public/assets/organizer-CQ9XYVCR.js"
	},
	"/assets/paystack-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-02T00:46:59.168Z",
		"size": 48,
		"path": "../public/assets/paystack-CAIeH5mq.js"
	},
	"/assets/profile-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-02T00:46:59.174Z",
		"size": 48,
		"path": "../public/assets/profile-CAIeH5mq.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-02T00:46:59.170Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/react-dom-CLvLRe_A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dff-7xb+6qsD3GU3PPNHA5bYH55zv+k\"",
		"mtime": "2026-12-02T00:46:59.177Z",
		"size": 3583,
		"path": "../public/assets/react-dom-CLvLRe_A.js"
	},
	"/assets/proxy-DtUnm4bu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b5f-36ot+ZS979EVxfTM4miVJLLCmmk\"",
		"mtime": "2026-12-02T00:46:59.176Z",
		"size": 138079,
		"path": "../public/assets/proxy-DtUnm4bu.js"
	},
	"/assets/roles-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-02T00:46:59.178Z",
		"size": 48,
		"path": "../public/assets/roles-CAIeH5mq.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-02T00:46:59.179Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/routes-q67UQM3b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"483f-HIU/mKt+RSMSrjbJDf2sbMlKYMQ\"",
		"mtime": "2026-12-02T00:46:59.181Z",
		"size": 18495,
		"path": "../public/assets/routes-q67UQM3b.js"
	},
	"/assets/schema-D5ySBuTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d15-1lCKPF3s6pbPgFUx5gbF1SX4NIU\"",
		"mtime": "2026-12-02T00:46:59.183Z",
		"size": 220437,
		"path": "../public/assets/schema-D5ySBuTR.js"
	},
	"/assets/schemas-BEoIlRg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165fc-/3I9Y1RwYNRLpT/AztcBM+SKNnw\"",
		"mtime": "2026-12-02T00:46:59.184Z",
		"size": 91644,
		"path": "../public/assets/schemas-BEoIlRg8.js"
	},
	"/assets/separator-BR6PERcW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"355-xQTK87fxbirJAYVFJEoGELds3OE\"",
		"mtime": "2026-12-02T00:46:59.190Z",
		"size": 853,
		"path": "../public/assets/separator-BR6PERcW.js"
	},
	"/assets/select-Dn9kKkAr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd56-J9N3KuZF3efaiFJeat2St9LIF6Q\"",
		"mtime": "2026-12-02T00:46:59.188Z",
		"size": 48470,
		"path": "../public/assets/select-Dn9kKkAr.js"
	},
	"/assets/shield-Bc1OPtrS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104-gl259nQAeJFAU5LccWvsHlqGM8E\"",
		"mtime": "2026-12-02T00:46:59.191Z",
		"size": 260,
		"path": "../public/assets/shield-Bc1OPtrS.js"
	},
	"/assets/signup-Ds81xHhP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e9-10jEDAIEI7f9VNrJxSXrunG4yp0\"",
		"mtime": "2026-12-02T00:46:59.192Z",
		"size": 5865,
		"path": "../public/assets/signup-Ds81xHhP.js"
	},
	"/assets/sonner-CcA8YHd5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8121-QazPtB9kzPL3cG0HUz6xkm1xcZY\"",
		"mtime": "2026-12-02T00:46:59.193Z",
		"size": 33057,
		"path": "../public/assets/sonner-CcA8YHd5.js"
	},
	"/assets/sparkles-BxCIuczv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e2-eCmCcqz6hYyMyxpkDw7JSpRTKik\"",
		"mtime": "2026-12-02T00:46:59.195Z",
		"size": 482,
		"path": "../public/assets/sparkles-BxCIuczv.js"
	},
	"/assets/sqlite-adapter-CPHI1FSV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-x0f11wuT6Err4znqm5dTsy8fSP8\"",
		"mtime": "2026-12-02T00:46:59.198Z",
		"size": 1015,
		"path": "../public/assets/sqlite-adapter-CPHI1FSV.js"
	},
	"/assets/sql-CMGg4CFX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e6-POkpIEBmTFVx6I9K85dAbm216WE\"",
		"mtime": "2026-12-02T00:46:59.197Z",
		"size": 13542,
		"path": "../public/assets/sql-CMGg4CFX.js"
	},
	"/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c510-/7XIAtyMaemN0ayR59faYzGixaM\"",
		"mtime": "2026-12-02T00:46:59.199Z",
		"size": 115984,
		"path": "../public/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js"
	},
	"/assets/star-BuxwlSZV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc-CTmpRKVH2F1v9lpxXaerdaRRMDI\"",
		"mtime": "2026-12-02T00:46:59.202Z",
		"size": 460,
		"path": "../public/assets/star-BuxwlSZV.js"
	},
	"/assets/tabs-CZHlkMeV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d55-Z4NbBjCweaFw2qYyY6ml+Esh/ys\"",
		"mtime": "2026-12-02T00:46:59.207Z",
		"size": 7509,
		"path": "../public/assets/tabs-CZHlkMeV.js"
	},
	"/assets/textarea-C6FBoTNQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-YpdH/fMH8mhqr+Bkx2knlL8HdKY\"",
		"mtime": "2026-12-02T00:46:59.208Z",
		"size": 857,
		"path": "../public/assets/textarea-C6FBoTNQ.js"
	},
	"/assets/verify-Bm1zNnkm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9ed-HWFkTRaTIn8VD2jnn/JrupcBCZk\"",
		"mtime": "2026-12-02T00:46:59.210Z",
		"size": 2541,
		"path": "../public/assets/verify-Bm1zNnkm.js"
	},
	"/assets/_-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-02T00:46:59.040Z",
		"size": 48,
		"path": "../public/assets/_-CAIeH5mq.js"
	},
	"/assets/useMatch-DXLhlvoV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"237-KH5spAMmnkpPaLPsUy+Zp21arRk\"",
		"mtime": "2026-12-02T00:46:59.209Z",
		"size": 567,
		"path": "../public/assets/useMatch-DXLhlvoV.js"
	},
	"/assets/_orderId-DSNsQddY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fdf-u8evm6BdViAOcOxkwt5/OZZylHk\"",
		"mtime": "2026-12-02T00:46:59.076Z",
		"size": 8159,
		"path": "../public/assets/_orderId-DSNsQddY.js"
	},
	"/assets/_slug-BxxNHBWA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"285d-5erZDzBBAP+DSBJchj0qP7G1OvI\"",
		"mtime": "2026-12-02T00:46:59.078Z",
		"size": 10333,
		"path": "../public/assets/_slug-BxxNHBWA.js"
	},
	"/assets/_ticketId-CFwU7YdH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28fe-3sb0na9nCCxcInvI3VnjSMp7l9Q\"",
		"mtime": "2026-12-02T00:46:59.082Z",
		"size": 10494,
		"path": "../public/assets/_ticketId-CFwU7YdH.js"
	},
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"582d-5Ja7t+ituGz7XLM/VtQuKZOpUIU\"",
		"mtime": "2026-12-02T00:46:59.214Z",
		"size": 22573,
		"path": "../public/.vite/manifest.json"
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
