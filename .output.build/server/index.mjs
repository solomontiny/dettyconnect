globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { i as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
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
	"/dettyconnect-download-banner.png": {
		"type": "image/png",
		"etag": "\"17d93-z7BKL5KM5tPiWQ56uqutemn/Sg4\"",
		"mtime": "2026-12-07T19:57:51.265Z",
		"size": 97683,
		"path": "../public/dettyconnect-download-banner.png"
	},
	"/dettyconnect-logo-reveal.gif": {
		"type": "image/gif",
		"etag": "\"26679-BjBWPciCWd+1pxCwrQiyBJ3Xh4k\"",
		"mtime": "2026-12-02T07:28:44.284Z",
		"size": 157305,
		"path": "../public/dettyconnect-logo-reveal.gif"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-11-19T10:39:53.871Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"79a-7YdPODJ8Ml40lb/CMQk+YlzuAy4\"",
		"mtime": "2026-11-26T07:57:39.445Z",
		"size": 1946,
		"path": "../public/favicon.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-10T07:13:27.765Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"5adf-3vJKvD87vT/NVah5SPRiyR+xT0U\"",
		"mtime": "2026-12-17T12:13:44.347Z",
		"size": 23263,
		"path": "../public/.vite/manifest.json"
	},
	"/assets/account-BG67g6ks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b58-o/yOuxSL8Z3ccF126x6ILvkaHeg\"",
		"mtime": "2026-12-17T12:13:42.856Z",
		"size": 11096,
		"path": "../public/assets/account-BG67g6ks.js"
	},
	"/assets/arrow-right-uyzMbl5Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-NRbOsG9JfbMizct9d1RYwCqekEU\"",
		"mtime": "2026-12-17T12:13:42.949Z",
		"size": 153,
		"path": "../public/assets/arrow-right-uyzMbl5Q.js"
	},
	"/assets/arrow-left-BT97Oxlg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-NW2un+mIQ6bhEohEttQ2/pPH7SU\"",
		"mtime": "2026-12-17T12:13:42.944Z",
		"size": 153,
		"path": "../public/assets/arrow-left-BT97Oxlg.js"
	},
	"/assets/badge-C3aGW0Lp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"308-/4dJi+iMu2TuGOUNXWNZyNn+MOI\"",
		"mtime": "2026-12-17T12:13:42.957Z",
		"size": 776,
		"path": "../public/assets/badge-C3aGW0Lp.js"
	},
	"/assets/button-BlzOn-Xu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514-+SVYENUE0OrfB+r140tk8APgKXc\"",
		"mtime": "2026-12-17T12:13:42.997Z",
		"size": 1300,
		"path": "../public/assets/button-BlzOn-Xu.js"
	},
	"/assets/card--w_Rfv6i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"427-sWLfsrOQGfPJ80ZPJPgstHgr6bE\"",
		"mtime": "2026-12-17T12:13:43.021Z",
		"size": 1063,
		"path": "../public/assets/card--w_Rfv6i.js"
	},
	"/assets/browser-jQh1_glh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-6bGJfRtIeQ6kmfjbgFeN06P0eOg\"",
		"mtime": "2026-12-17T12:13:42.976Z",
		"size": 23477,
		"path": "../public/assets/browser-jQh1_glh.js"
	},
	"/assets/circle-alert-CswSUFKH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-tG33rItGnMWkaZBKvGTeYzWNyXw\"",
		"mtime": "2026-12-17T12:13:43.045Z",
		"size": 238,
		"path": "../public/assets/circle-alert-CswSUFKH.js"
	},
	"/DETTYCONNECT-logo-transparent.png": {
		"type": "image/png",
		"etag": "\"2c57b-GEvyQSVki6dLUqWAETE1h2S0Wec\"",
		"mtime": "2026-12-12T11:33:28.958Z",
		"size": 181627,
		"path": "../public/DETTYCONNECT-logo-transparent.png"
	},
	"/assets/clock-BxHgFxe_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-mF5SF0Hm9TZakEreB/tvjxwrXGA\"",
		"mtime": "2026-12-17T12:13:43.077Z",
		"size": 157,
		"path": "../public/assets/clock-BxHgFxe_.js"
	},
	"/assets/apply-D7diriws.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"107c-sBpwW1ypen71P34wsr7jIHDOqDI\"",
		"mtime": "2026-12-17T12:13:42.905Z",
		"size": 4220,
		"path": "../public/assets/apply-D7diriws.js"
	},
	"/assets/checkin-D3s1_kaC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"219f-oNv5ZvCwOc9LXDAeAJqSqhthoGM\"",
		"mtime": "2026-12-17T12:13:43.024Z",
		"size": 8607,
		"path": "../public/assets/checkin-D3s1_kaC.js"
	},
	"/assets/circle-check-big-B-xBzepF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b6-n7hVTGVQslvaQOft3kSZwBeq6Jc\"",
		"mtime": "2026-12-17T12:13:43.059Z",
		"size": 182,
		"path": "../public/assets/circle-check-big-B-xBzepF.js"
	},
	"/assets/dist-C_KChyZD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3946-Cn2ZRLt7jwD0bcSHr3+IsZFyZ2c\"",
		"mtime": "2026-12-17T12:13:43.122Z",
		"size": 14662,
		"path": "../public/assets/dist-C_KChyZD.js"
	},
	"/assets/dist-gkzKE0eS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-WrADlCf4lBGWMkYBzYRhJy4y6p4\"",
		"mtime": "2026-12-17T12:13:43.136Z",
		"size": 707,
		"path": "../public/assets/dist-gkzKE0eS.js"
	},
	"/assets/discover-Db72NCor.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a94-hZHzOq7AX38QTpzICeRJEIpiMTk\"",
		"mtime": "2026-12-17T12:13:43.097Z",
		"size": 10900,
		"path": "../public/assets/discover-Db72NCor.js"
	},
	"/assets/dist-xNuvLl9h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15dd0-Kby/UAIkKUASll9g0fpNbA5gleY\"",
		"mtime": "2026-12-17T12:13:43.150Z",
		"size": 89552,
		"path": "../public/assets/dist-xNuvLl9h.js"
	},
	"/assets/admin-BsTdhD0f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"78ff-1uLaaVzZIFoHTyfJxwCusGnw7cw\"",
		"mtime": "2026-12-17T12:13:42.889Z",
		"size": 30975,
		"path": "../public/assets/admin-BsTdhD0f.js"
	},
	"/assets/dialog-ClR4OhTj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e1-AXGEH6NCi6mzWlbASjk8hhTBRrA\"",
		"mtime": "2026-12-17T12:13:43.089Z",
		"size": 2273,
		"path": "../public/assets/dialog-ClR4OhTj.js"
	},
	"/assets/eye-CDBUb55-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-Ry0AOn17zJCFaDhaDbaUadFwMsU\"",
		"mtime": "2026-12-17T12:13:43.192Z",
		"size": 244,
		"path": "../public/assets/eye-CDBUb55-.js"
	},
	"/assets/event-card-RfqaaaUG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d87-wLwVWK+KSpl5Hso6glkRxU3/tmE\"",
		"mtime": "2026-12-17T12:13:43.160Z",
		"size": 7559,
		"path": "../public/assets/event-card-RfqaaaUG.js"
	},
	"/assets/file-text-B8UKnb1A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"175-fSCYJ8d28a/itto6s/Iw0DgMyPQ\"",
		"mtime": "2026-12-17T12:13:43.205Z",
		"size": 373,
		"path": "../public/assets/file-text-B8UKnb1A.js"
	},
	"/assets/forgot-password-FhsuXm6Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10bb-z9xo1/4/6Q/VZjG9Gs2HjYmu9RU\"",
		"mtime": "2026-12-17T12:13:43.215Z",
		"size": 4283,
		"path": "../public/assets/forgot-password-FhsuXm6Q.js"
	},
	"/assets/label-CuarFwPd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b1-G/yqNim9ApzmRrkhiY13ye5vMfQ\"",
		"mtime": "2026-12-17T12:13:43.260Z",
		"size": 689,
		"path": "../public/assets/label-CuarFwPd.js"
	},
	"/assets/index-CKjI0ntW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d463-+yiV5kchmOb+6flMxR+E2q5XcFQ\"",
		"mtime": "2026-12-17T12:13:44.326Z",
		"size": 119907,
		"path": "../public/assets/index-CKjI0ntW.css"
	},
	"/assets/format-Bz18hgaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U\"",
		"mtime": "2026-12-17T12:13:43.247Z",
		"size": 19258,
		"path": "../public/assets/format-Bz18hgaL.js"
	},
	"/assets/login-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:43.320Z",
		"size": 48,
		"path": "../public/assets/login-CAIeH5mq.js"
	},
	"/assets/login-DTZfAheH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f0-Ozj8g7J1xuL5gIGRrF87JqseXcc\"",
		"mtime": "2026-12-17T12:13:43.344Z",
		"size": 5616,
		"path": "../public/assets/login-DTZfAheH.js"
	},
	"/assets/lock-B26SHdbL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23b-BngIiFJ4KMo+MOI8iQY5R1tZcHU\"",
		"mtime": "2026-12-17T12:13:43.292Z",
		"size": 571,
		"path": "../public/assets/lock-B26SHdbL.js"
	},
	"/assets/mail-KUxC0gTx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9-K9XqmsMyIZKO15N8yc4C//lVLW4\"",
		"mtime": "2026-12-17T12:13:43.399Z",
		"size": 201,
		"path": "../public/assets/mail-KUxC0gTx.js"
	},
	"/assets/map-pin-clXRpY21.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-7PWjL5i98TWQXmTNUbANLy9SfQQ\"",
		"mtime": "2026-12-17T12:13:43.442Z",
		"size": 451,
		"path": "../public/assets/map-pin-clXRpY21.js"
	},
	"/assets/loader-circle-DT6f1jAP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84-Mor/2wYsik6SpeVF32LOc0mFDxg\"",
		"mtime": "2026-12-17T12:13:43.274Z",
		"size": 132,
		"path": "../public/assets/loader-circle-DT6f1jAP.js"
	},
	"/assets/input-gBLmtom2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271-JZ7xpEJomxXnxqBd6Z68lJ7XMN8\"",
		"mtime": "2026-12-17T12:13:43.250Z",
		"size": 625,
		"path": "../public/assets/input-gBLmtom2.js"
	},
	"/assets/paystack-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:43.610Z",
		"size": 48,
		"path": "../public/assets/paystack-CAIeH5mq.js"
	},
	"/assets/near-you-BRC-4tY5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39d2-NnyVXazRlYSVwUqELaPiMeXbjOo\"",
		"mtime": "2026-12-17T12:13:43.465Z",
		"size": 14802,
		"path": "../public/assets/near-you-BRC-4tY5.js"
	},
	"/assets/plus-B-Mom43G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-tYO2TRYFy1VWNVhjSthwDcdl45A\"",
		"mtime": "2026-12-17T12:13:43.644Z",
		"size": 141,
		"path": "../public/assets/plus-B-Mom43G.js"
	},
	"/assets/organizer-CeApE6M3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"78d5-eNYrRgMotaN5QQIJn2XKGm+tW8U\"",
		"mtime": "2026-12-17T12:13:43.556Z",
		"size": 30933,
		"path": "../public/assets/organizer-CeApE6M3.js"
	},
	"/assets/preload-helper-Bbtdm7X1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12a1-U8BclQiHbLvj6rtSZKKu3l1FXfw\"",
		"mtime": "2026-12-17T12:13:43.695Z",
		"size": 4769,
		"path": "../public/assets/preload-helper-Bbtdm7X1.js"
	},
	"/assets/profile-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:43.697Z",
		"size": 48,
		"path": "../public/assets/profile-CAIeH5mq.js"
	},
	"/assets/proxy-BAW6XLut.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b5f-srBFDhG7LdPlptiA+XfaQmA8KIA\"",
		"mtime": "2026-12-17T12:13:43.787Z",
		"size": 138079,
		"path": "../public/assets/proxy-BAW6XLut.js"
	},
	"/assets/index-CtISKjVg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52c1f-59T+RKIjY4romL5d/2yBNaBVRDo\"",
		"mtime": "2026-12-17T12:13:42.763Z",
		"size": 338975,
		"path": "../public/assets/index-CtISKjVg.js"
	},
	"/assets/request-response-CRr4ULYw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a4-6pEW2/iSseCyfCYgqMKgDZwxx+o\"",
		"mtime": "2026-12-17T12:13:43.811Z",
		"size": 420,
		"path": "../public/assets/request-response-CRr4ULYw.js"
	},
	"/assets/react-dom-DpHUHRqy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dff-+g3jEh3GueYyDVYG2SyJeTho1lU\"",
		"mtime": "2026-12-17T12:13:43.798Z",
		"size": 3583,
		"path": "../public/assets/react-dom-DpHUHRqy.js"
	},
	"/assets/reset-password-tOZ4O_mQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18e9-/BrMfCSjL6c90gcwHk91PZk9n4E\"",
		"mtime": "2026-12-17T12:13:43.831Z",
		"size": 6377,
		"path": "../public/assets/reset-password-tOZ4O_mQ.js"
	},
	"/assets/roles-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:43.846Z",
		"size": 48,
		"path": "../public/assets/roles-CAIeH5mq.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-17T12:13:43.883Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/rolldown-runtime-CbXtAM7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8\"",
		"mtime": "2026-12-17T12:13:43.863Z",
		"size": 589,
		"path": "../public/assets/rolldown-runtime-CbXtAM7H.js"
	},
	"/assets/routes-Djswmn8F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f51-z8i+LRTxmuvnTNWnPHC3S3P/9Qo\"",
		"mtime": "2026-12-17T12:13:43.946Z",
		"size": 16209,
		"path": "../public/assets/routes-Djswmn8F.js"
	},
	"/assets/schemas-Baizbeh_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1335b-rx/nDOs9P226ks8HXgGXsgfa3bs\"",
		"mtime": "2026-12-17T12:13:43.971Z",
		"size": 78683,
		"path": "../public/assets/schemas-Baizbeh_.js"
	},
	"/assets/select-DFOJfGD0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126e3-FU/np27MEZmaSikf29aU3bAkYAo\"",
		"mtime": "2026-12-17T12:13:44.029Z",
		"size": 75491,
		"path": "../public/assets/select-DFOJfGD0.js"
	},
	"/assets/sliders-horizontal-_q2kSPoy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19c-A0BmcIOhWwKwWIbHnlvwZRIAMNo\"",
		"mtime": "2026-12-17T12:13:44.087Z",
		"size": 412,
		"path": "../public/assets/sliders-horizontal-_q2kSPoy.js"
	},
	"/assets/separator-DlYByyh8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"355-0BPVoU5oZEfft/6NBV3HvK6Pabc\"",
		"mtime": "2026-12-17T12:13:44.032Z",
		"size": 853,
		"path": "../public/assets/separator-DlYByyh8.js"
	},
	"/assets/signup-DTSA309i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17c9-IOUdQ9Iq8DYNJyuEX17/J4Ol13Q\"",
		"mtime": "2026-12-17T12:13:44.071Z",
		"size": 6089,
		"path": "../public/assets/signup-DTSA309i.js"
	},
	"/assets/star-BNjYCr-l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc-cORPbrWwjF/co68oMGx6U5ZKRfM\"",
		"mtime": "2026-12-17T12:13:44.099Z",
		"size": 460,
		"path": "../public/assets/star-BNjYCr-l.js"
	},
	"/assets/textarea-DW93G_p9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20b-pysUpxxNDb60FDzwRTYzMAmRjMo\"",
		"mtime": "2026-12-17T12:13:44.126Z",
		"size": 523,
		"path": "../public/assets/textarea-DW93G_p9.js"
	},
	"/assets/sonner-fFOj7YAS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8121-ho8ZRsossbHwpO3iChYKaxE2rng\"",
		"mtime": "2026-12-17T12:13:44.093Z",
		"size": 33057,
		"path": "../public/assets/sonner-fFOj7YAS.js"
	},
	"/assets/tabs-CmWn4Fo3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d35-CklKsrm61gpvWeEkPnNTfyMXKdo\"",
		"mtime": "2026-12-17T12:13:44.114Z",
		"size": 7477,
		"path": "../public/assets/tabs-CmWn4Fo3.js"
	},
	"/assets/ticket-check-Bx-nGMfQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-I1xYDZEEqeK8urXebtNuQoWX1io\"",
		"mtime": "2026-12-17T12:13:44.129Z",
		"size": 247,
		"path": "../public/assets/ticket-check-Bx-nGMfQ.js"
	},
	"/assets/useMatch-BgwmCLxo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"223-98wO9Nq3x2j9FHhv7CTu5JI8OxQ\"",
		"mtime": "2026-12-17T12:13:44.160Z",
		"size": 547,
		"path": "../public/assets/useMatch-BgwmCLxo.js"
	},
	"/assets/useNavigate-DlTjavEf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4-sdMQnsOZx9JS7WWTRio+uV3geFg\"",
		"mtime": "2026-12-17T12:13:44.206Z",
		"size": 228,
		"path": "../public/assets/useNavigate-DlTjavEf.js"
	},
	"/assets/upload-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:44.134Z",
		"size": 48,
		"path": "../public/assets/upload-CAIeH5mq.js"
	},
	"/assets/verify-email-BUsemDZb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c7-76Zpt55xe1xXZivDhnvBI1VQNXM\"",
		"mtime": "2026-12-17T12:13:44.303Z",
		"size": 4295,
		"path": "../public/assets/verify-email-BUsemDZb.js"
	},
	"/assets/useSearch-DWmiTvXK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da-0sZ3cGlS1rw7bjr0x9fmeJBLxfs\"",
		"mtime": "2026-12-17T12:13:44.263Z",
		"size": 218,
		"path": "../public/assets/useSearch-DWmiTvXK.js"
	},
	"/assets/verify-DWbP7L5V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a9a-vfyXa2QMGiaGEteqpYyw3ucN9R4\"",
		"mtime": "2026-12-17T12:13:44.296Z",
		"size": 2714,
		"path": "../public/assets/verify-DWbP7L5V.js"
	},
	"/assets/useQuery-D4P9bo4R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227d-+1U087555gQ/8y1hnN5ow/G7MWA\"",
		"mtime": "2026-12-17T12:13:44.236Z",
		"size": 8829,
		"path": "../public/assets/useQuery-D4P9bo4R.js"
	},
	"/assets/_-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-17T12:13:42.778Z",
		"size": 48,
		"path": "../public/assets/_-CAIeH5mq.js"
	},
	"/assets/_slug-BAddv6Uq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2eeb-s1SXe6SkAMprIv2lEWWVRIXW41E\"",
		"mtime": "2026-12-17T12:13:42.842Z",
		"size": 12011,
		"path": "../public/assets/_slug-BAddv6Uq.js"
	},
	"/assets/_orderId-B6R-8uiw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2802-2Naxe1GINN6ZplrgsWGiB9qfu+M\"",
		"mtime": "2026-12-17T12:13:42.817Z",
		"size": 10242,
		"path": "../public/assets/_orderId-B6R-8uiw.js"
	},
	"/assets/_ticketId-CUwxI3d1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2917-iBW1K/iAbFvVsNylf74m4yOf68o\"",
		"mtime": "2026-12-17T12:13:42.848Z",
		"size": 10519,
		"path": "../public/assets/_ticketId-CUwxI3d1.js"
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
	"/images/event-04-trademark-cebu-28-dec.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1a2-YhtfwGqW9ppDh2EkbUjAiQ3EVQI\"",
		"mtime": "2026-11-30T06:54:37.294Z",
		"size": 53666,
		"path": "../public/images/event-04-trademark-cebu-28-dec.jpg"
	},
	"/images/event-dj-thinez.jpg": {
		"type": "image/jpeg",
		"etag": "\"7b7c-SfTuaK3IaHgbsaG2/2C1X3PFgEY\"",
		"mtime": "2026-12-08T08:53:36.792Z",
		"size": 31612,
		"path": "../public/images/event-dj-thinez.jpg"
	},
	"/images/event-circus-december.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1a2-YhtfwGqW9ppDh2EkbUjAiQ3EVQI\"",
		"mtime": "2026-12-08T08:53:36.767Z",
		"size": 53666,
		"path": "../public/images/event-circus-december.jpg"
	},
	"/images/event-detty-dec-fest.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-12-08T09:20:25.887Z",
		"size": 47966,
		"path": "../public/images/event-detty-dec-fest.jpg"
	},
	"/images/event-hypekid.jpg": {
		"type": "image/jpeg",
		"etag": "\"f965-jtTs85gfw4GZxePuHvDSn3z74DA\"",
		"mtime": "2026-12-08T08:53:36.741Z",
		"size": 63845,
		"path": "../public/images/event-hypekid.jpg"
	},
	"/videos/dettyconnect-hero.mp4": {
		"type": "video/mp4",
		"etag": "\"369d7-rAPRmUk6jhi7J/Ao74HtJV4iNsg\"",
		"mtime": "2026-12-08T09:20:25.982Z",
		"size": 223703,
		"path": "../public/videos/dettyconnect-hero.mp4"
	},
	"/images/hero-dettyconnect.png": {
		"type": "image/png",
		"etag": "\"de4e8-95tca/yCdhKMFVCz+vE9oYsLaLE\"",
		"mtime": "2026-12-08T08:53:36.692Z",
		"size": 910568,
		"path": "../public/images/hero-dettyconnect.png"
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
	"/images/afrobeats-festival.png": {
		"type": "image/png",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-19T10:39:53.735Z",
		"size": 2266680,
		"path": "../public/images/afrobeats-festival.png"
	},
	"/images/hero-crowd-01.jpg": {
		"type": "image/jpeg",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-30T13:28:13.541Z",
		"size": 2266680,
		"path": "../public/images/hero-crowd-01.jpg"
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
