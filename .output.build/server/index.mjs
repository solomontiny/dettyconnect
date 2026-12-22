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
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"79a-7YdPODJ8Ml40lb/CMQk+YlzuAy4\"",
		"mtime": "2026-11-26T07:57:39.445Z",
		"size": 1946,
		"path": "../public/favicon.png"
	},
	"/dettyconnect-download-banner.png": {
		"type": "image/png",
		"etag": "\"17d93-z7BKL5KM5tPiWQ56uqutemn/Sg4\"",
		"mtime": "2026-12-07T19:57:51.265Z",
		"size": 97683,
		"path": "../public/dettyconnect-download-banner.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-10T07:13:27.765Z",
		"size": 20373,
		"path": "../public/favicon.ico"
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
	"/.vite/manifest.json": {
		"type": "application/json",
		"etag": "\"6a88-1Ry8vvsFTyA2YbSXcgYwUIjqDYY\"",
		"mtime": "2026-12-21T09:29:10.382Z",
		"size": 27272,
		"path": "../public/.vite/manifest.json"
	},
	"/DETTYCONNECT-logo-transparent.png": {
		"type": "image/png",
		"etag": "\"2c57b-GEvyQSVki6dLUqWAETE1h2S0Wec\"",
		"mtime": "2026-12-12T11:33:28.958Z",
		"size": 181627,
		"path": "../public/DETTYCONNECT-logo-transparent.png"
	},
	"/assets/arrow-right-Cya_bHzS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-uppnVA/NioBax1WE/9y/EB2MzVE\"",
		"mtime": "2026-12-21T09:29:10.276Z",
		"size": 153,
		"path": "../public/assets/arrow-right-Cya_bHzS.js"
	},
	"/assets/admin-DagZHdvi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"939a-0q6QddaU8Bpezso970mvVpwvV3c\"",
		"mtime": "2026-12-21T09:29:10.273Z",
		"size": 37786,
		"path": "../public/assets/admin-DagZHdvi.js"
	},
	"/assets/arrow-left-CjyuBcCE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-iMdzZ+nkgUsOkBL4a43J+nQPFo4\"",
		"mtime": "2026-12-21T09:29:10.276Z",
		"size": 153,
		"path": "../public/assets/arrow-left-CjyuBcCE.js"
	},
	"/assets/account-D3SKq1Fo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b7-wZVaGZCM5DMlIkeiCghPV+PXR2s\"",
		"mtime": "2026-12-21T09:29:10.272Z",
		"size": 12471,
		"path": "../public/assets/account-D3SKq1Fo.js"
	},
	"/assets/badge-BbcUo2h9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32a-icJ9MmOs8vIImcH88d5QXp10Qaw\"",
		"mtime": "2026-12-21T09:29:10.280Z",
		"size": 810,
		"path": "../public/assets/badge-BbcUo2h9.js"
	},
	"/assets/apply-C0dqb6ve.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10c3-8XU9adQTXNdik72Km6wZQTdswyU\"",
		"mtime": "2026-12-21T09:29:10.274Z",
		"size": 4291,
		"path": "../public/assets/apply-C0dqb6ve.js"
	},
	"/assets/browser-jQh1_glh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-6bGJfRtIeQ6kmfjbgFeN06P0eOg\"",
		"mtime": "2026-12-21T09:29:10.282Z",
		"size": 23477,
		"path": "../public/assets/browser-jQh1_glh.js"
	},
	"/assets/button-DUWyPr5e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-SSSgTtFwmWiFCiq/VOF1j7sSXE4\"",
		"mtime": "2026-12-21T09:29:10.282Z",
		"size": 1339,
		"path": "../public/assets/button-DUWyPr5e.js"
	},
	"/assets/calendar-BRdYFOJz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f5-EgV/MxycDLEjQIZpDACStK4AK0c\"",
		"mtime": "2026-12-21T09:29:10.284Z",
		"size": 245,
		"path": "../public/assets/calendar-BRdYFOJz.js"
	},
	"/assets/card-HMGo8hhs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44e-ocVz2GoXWnMgA21MmfEGMM/i7bQ\"",
		"mtime": "2026-12-21T09:29:10.285Z",
		"size": 1102,
		"path": "../public/assets/card-HMGo8hhs.js"
	},
	"/assets/checkin-CK8YII7E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2208-4aA7f/JH/a13ejrcKH9n16LXQss\"",
		"mtime": "2026-12-21T09:29:10.286Z",
		"size": 8712,
		"path": "../public/assets/checkin-CK8YII7E.js"
	},
	"/assets/circle-alert-dl0ln79p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee-Y5+feaLXGQzeNHp2c7KU0DOvuFQ\"",
		"mtime": "2026-12-21T09:29:10.288Z",
		"size": 238,
		"path": "../public/assets/circle-alert-dl0ln79p.js"
	},
	"/assets/discover-BbJ42-kx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2afa-l0gh2ONTj8+tJL7T6gDGKKQufvs\"",
		"mtime": "2026-12-21T09:29:10.291Z",
		"size": 11002,
		"path": "../public/assets/discover-BbJ42-kx.js"
	},
	"/assets/dialog-CulXYSmY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d1-sKJ5drZJg3ewz7xi/TxltWcVK5M\"",
		"mtime": "2026-12-21T09:29:10.291Z",
		"size": 2513,
		"path": "../public/assets/dialog-CulXYSmY.js"
	},
	"/assets/dist-B9_dQ3cO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f68-q6HcIY1mgQyRyKZzm67bhISdqmc\"",
		"mtime": "2026-12-21T09:29:10.294Z",
		"size": 32616,
		"path": "../public/assets/dist-B9_dQ3cO.js"
	},
	"/assets/circle-check-big-zJ60VLhj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b6-i8aMqyQ3FKXhWDhMqANt20sq8sg\"",
		"mtime": "2026-12-21T09:29:10.288Z",
		"size": 182,
		"path": "../public/assets/circle-check-big-zJ60VLhj.js"
	},
	"/assets/dist-BMnXWYCr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396d-qTNVB4A8/lzkpIkyiJ0JQmJY2G8\"",
		"mtime": "2026-12-21T09:29:10.296Z",
		"size": 14701,
		"path": "../public/assets/dist-BMnXWYCr.js"
	},
	"/assets/clock-CAR0qjV3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-HTn1GSvpF1Pc8rdDl5jgQgFlXkE\"",
		"mtime": "2026-12-21T09:29:10.290Z",
		"size": 157,
		"path": "../public/assets/clock-CAR0qjV3.js"
	},
	"/assets/dist-Dl6FSJ1i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ef-1B9QDnBiUhYWS6lBaRbbrIgxC2s\"",
		"mtime": "2026-12-21T09:29:10.299Z",
		"size": 751,
		"path": "../public/assets/dist-Dl6FSJ1i.js"
	},
	"/assets/dist-C0-WNOIC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13f46-knBR366gc6brs8tCi5o2NMmj/wk\"",
		"mtime": "2026-12-21T09:29:10.299Z",
		"size": 81734,
		"path": "../public/assets/dist-C0-WNOIC.js"
	},
	"/assets/event-card-CQqsRL-7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7b-wnHXFa2nATLdutQoEaDm3GWVmys\"",
		"mtime": "2026-12-21T09:29:10.303Z",
		"size": 8059,
		"path": "../public/assets/event-card-CQqsRL-7.js"
	},
	"/assets/events-BX0PpIx3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd-/ZkzxYBQIkZsfZmzZldio/AyHyo\"",
		"mtime": "2026-12-21T09:29:10.305Z",
		"size": 189,
		"path": "../public/assets/events-BX0PpIx3.js"
	},
	"/assets/eye-BbTheXSo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-abdFMOB19uzvBsA9PEdYfzc+hKY\"",
		"mtime": "2026-12-21T09:29:10.305Z",
		"size": 244,
		"path": "../public/assets/eye-BbTheXSo.js"
	},
	"/assets/file-text-DUTLJ5pj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"175-Wsy9QNHGCZmUhTNlAKvxRF9K6Mo\"",
		"mtime": "2026-12-21T09:29:10.308Z",
		"size": 373,
		"path": "../public/assets/file-text-DUTLJ5pj.js"
	},
	"/assets/forgot-password-CHxsKBEU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1102-KMSBAjp3BpW8tvqoC9g0LuZNv/I\"",
		"mtime": "2026-12-21T09:29:10.309Z",
		"size": 4354,
		"path": "../public/assets/forgot-password-CHxsKBEU.js"
	},
	"/assets/format-Bz18hgaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U\"",
		"mtime": "2026-12-21T09:29:10.311Z",
		"size": 19258,
		"path": "../public/assets/format-Bz18hgaL.js"
	},
	"/assets/index-DjKdeYzd.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d685-ERHlbVAoUipSQcRcG3OBfsGxKcA\"",
		"mtime": "2026-12-21T09:29:10.380Z",
		"size": 120453,
		"path": "../public/assets/index-DjKdeYzd.css"
	},
	"/assets/index-DJPlQ8pA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f354-1fP86/OQSOwIhxIxqoCKVvEaKJQ\"",
		"mtime": "2026-12-21T09:29:10.262Z",
		"size": 324436,
		"path": "../public/assets/index-DJPlQ8pA.js"
	},
	"/assets/jsx-runtime-CIHwb6Jn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-0rtICLht7O+LJbmVl+RrbkaJL0c\"",
		"mtime": "2026-12-21T09:29:10.313Z",
		"size": 7899,
		"path": "../public/assets/jsx-runtime-CIHwb6Jn.js"
	},
	"/assets/input-CBX6gFTk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"298-8in4woNrLc73irAvghjksimWK54\"",
		"mtime": "2026-12-21T09:29:10.313Z",
		"size": 664,
		"path": "../public/assets/input-CBX6gFTk.js"
	},
	"/assets/label-8689ENL2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d8-kgCEOyUl/1rSeUeX0Np40EBlvmg\"",
		"mtime": "2026-12-21T09:29:10.315Z",
		"size": 728,
		"path": "../public/assets/label-8689ENL2.js"
	},
	"/assets/loader-circle-uVqKlRcY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84-YvNCBCkLTys5Ve7wxZPjN7Fkdmk\"",
		"mtime": "2026-12-21T09:29:10.317Z",
		"size": 132,
		"path": "../public/assets/loader-circle-uVqKlRcY.js"
	},
	"/assets/lock-BYP3iKtI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23b-A6rqfWIgFLNaqxh0l1n1RC9oyb0\"",
		"mtime": "2026-12-21T09:29:10.319Z",
		"size": 571,
		"path": "../public/assets/lock-BYP3iKtI.js"
	},
	"/assets/login-B1Bs-qOr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1634-8/SL6nwUhvQxCB20w9T5VAFjca4\"",
		"mtime": "2026-12-21T09:29:10.320Z",
		"size": 5684,
		"path": "../public/assets/login-B1Bs-qOr.js"
	},
	"/assets/login-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.321Z",
		"size": 48,
		"path": "../public/assets/login-CAIeH5mq.js"
	},
	"/assets/mail-v5PFdrPM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9-G1qF9quckb3Icz0aurz63oO1QTU\"",
		"mtime": "2026-12-21T09:29:10.323Z",
		"size": 201,
		"path": "../public/assets/mail-v5PFdrPM.js"
	},
	"/assets/map-pin-CRisYoER.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-MkR4qr6u0XQKBEN/Fhu8+oPkLQo\"",
		"mtime": "2026-12-21T09:29:10.324Z",
		"size": 247,
		"path": "../public/assets/map-pin-CRisYoER.js"
	},
	"/assets/near-you-CekIVPwR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3a62-+wbNFbV7vAuuTIHkrhErUw8bLuk\"",
		"mtime": "2026-12-21T09:29:10.326Z",
		"size": 14946,
		"path": "../public/assets/near-you-CekIVPwR.js"
	},
	"/assets/organizer-B_b_oKS4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f9c-/oGnYnbInbn2C2btDiyX/WXYlzc\"",
		"mtime": "2026-12-21T09:29:10.326Z",
		"size": 32668,
		"path": "../public/assets/organizer-B_b_oKS4.js"
	},
	"/assets/paystack-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.328Z",
		"size": 48,
		"path": "../public/assets/paystack-CAIeH5mq.js"
	},
	"/assets/plus-DbYWg4D4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-82xrfXu6Xk8/A2dHw06J8F/RWtI\"",
		"mtime": "2026-12-21T09:29:10.330Z",
		"size": 141,
		"path": "../public/assets/plus-DbYWg4D4.js"
	},
	"/assets/preload-helper-DrKgjr7-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12c8-n2Ew/zEktrQrkuxVpqMuCFHRONc\"",
		"mtime": "2026-12-21T09:29:10.332Z",
		"size": 4808,
		"path": "../public/assets/preload-helper-DrKgjr7-.js"
	},
	"/assets/profile-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.334Z",
		"size": 48,
		"path": "../public/assets/profile-CAIeH5mq.js"
	},
	"/assets/QueryClientProvider-xfNdSBCm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3bb7-VHXQy/vfIs342YuRVyfOaz6wiyk\"",
		"mtime": "2026-12-21T09:29:10.264Z",
		"size": 15287,
		"path": "../public/assets/QueryClientProvider-xfNdSBCm.js"
	},
	"/assets/proxy-C9N5dQXu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b66-scG/Pw3UPZRHIDovb/nQ7J6pTX8\"",
		"mtime": "2026-12-21T09:29:10.335Z",
		"size": 138086,
		"path": "../public/assets/proxy-C9N5dQXu.js"
	},
	"/assets/react-dom-COtDNm3a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e06-iHcCUkCEsvKYR1ycreklhcQRnao\"",
		"mtime": "2026-12-21T09:29:10.337Z",
		"size": 3590,
		"path": "../public/assets/react-dom-COtDNm3a.js"
	},
	"/assets/request-response-CRr4ULYw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a4-6pEW2/iSseCyfCYgqMKgDZwxx+o\"",
		"mtime": "2026-12-21T09:29:10.338Z",
		"size": 420,
		"path": "../public/assets/request-response-CRr4ULYw.js"
	},
	"/assets/reset-password-BQ2VUypZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1930-ljoUA4iIWGOP6gQhsrXDX6NDst4\"",
		"mtime": "2026-12-21T09:29:10.338Z",
		"size": 6448,
		"path": "../public/assets/reset-password-BQ2VUypZ.js"
	},
	"/assets/roles-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.340Z",
		"size": 48,
		"path": "../public/assets/roles-CAIeH5mq.js"
	},
	"/assets/rolldown-runtime-CbXtAM7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8\"",
		"mtime": "2026-12-21T09:29:10.342Z",
		"size": 589,
		"path": "../public/assets/rolldown-runtime-CbXtAM7H.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-21T09:29:10.345Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/routes-CmblrI0y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4653-dMeXSkdh5zBcAZ4ncNZU+NW5rVY\"",
		"mtime": "2026-12-21T09:29:10.346Z",
		"size": 18003,
		"path": "../public/assets/routes-CmblrI0y.js"
	},
	"/assets/schemas-Baizbeh_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1335b-rx/nDOs9P226ks8HXgGXsgfa3bs\"",
		"mtime": "2026-12-21T09:29:10.349Z",
		"size": 78683,
		"path": "../public/assets/schemas-Baizbeh_.js"
	},
	"/assets/select-ISWOdfP9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1269f-iV7fut1bw9xB6xro3JZ8QQGjXfs\"",
		"mtime": "2026-12-21T09:29:10.350Z",
		"size": 75423,
		"path": "../public/assets/select-ISWOdfP9.js"
	},
	"/assets/separator-DRTeg_Qx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37c-Aj/R3IgiLI3biNE2sRVqjtzTXTg\"",
		"mtime": "2026-12-21T09:29:10.352Z",
		"size": 892,
		"path": "../public/assets/separator-DRTeg_Qx.js"
	},
	"/assets/shield-DubLTl0d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104-z539IYoSZgMSvb8hUvyZ2zIwtbE\"",
		"mtime": "2026-12-21T09:29:10.353Z",
		"size": 260,
		"path": "../public/assets/shield-DubLTl0d.js"
	},
	"/assets/sliders-horizontal-CFh7QAhz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19c-yP0EB3Lg64F/hV7YmjjnUwC0E3s\"",
		"mtime": "2026-12-21T09:29:10.355Z",
		"size": 412,
		"path": "../public/assets/sliders-horizontal-CFh7QAhz.js"
	},
	"/assets/signup-CQmqpjxo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1810-v7OqdX3DLUFQZyXeBjxOwv1I73w\"",
		"mtime": "2026-12-21T09:29:10.355Z",
		"size": 6160,
		"path": "../public/assets/signup-CQmqpjxo.js"
	},
	"/assets/sonner-DJPvdZSU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21c-6yFOii+Tu5NMq9vir0aeBoQhtWU\"",
		"mtime": "2026-12-21T09:29:10.357Z",
		"size": 540,
		"path": "../public/assets/sonner-DJPvdZSU.js"
	},
	"/assets/star-DGvVbNdx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc-LlCJ8jQjm4dDjmJt8C01wUxWUy0\"",
		"mtime": "2026-12-21T09:29:10.359Z",
		"size": 460,
		"path": "../public/assets/star-DGvVbNdx.js"
	},
	"/assets/tabs-D0oQ548k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d57-PZ2gL4RHEppvRCPF3zllHuS+vEI\"",
		"mtime": "2026-12-21T09:29:10.361Z",
		"size": 7511,
		"path": "../public/assets/tabs-D0oQ548k.js"
	},
	"/assets/textarea-YR1N1b23.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232-rgjoUceQp1brtiwejExivMkgc+0\"",
		"mtime": "2026-12-21T09:29:10.363Z",
		"size": 562,
		"path": "../public/assets/textarea-YR1N1b23.js"
	},
	"/assets/ticket-BlTwSu4F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"135-aeDH5PPF5IbQh95wvw2F0fKc3CM\"",
		"mtime": "2026-12-21T09:29:10.364Z",
		"size": 309,
		"path": "../public/assets/ticket-BlTwSu4F.js"
	},
	"/assets/ticket-check-CrsbeWT8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-vkmQi16lQy8ZlKRX3rMwBCFoYNg\"",
		"mtime": "2026-12-21T09:29:10.364Z",
		"size": 247,
		"path": "../public/assets/ticket-check-CrsbeWT8.js"
	},
	"/assets/upload-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.366Z",
		"size": 48,
		"path": "../public/assets/upload-CAIeH5mq.js"
	},
	"/assets/useMatch-BrnwmSUM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24a-woSMHJfJTedqdmxUe0JiQqlibqo\"",
		"mtime": "2026-12-21T09:29:10.366Z",
		"size": 586,
		"path": "../public/assets/useMatch-BrnwmSUM.js"
	},
	"/assets/useNavigate-nlOt26gy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-qpqWgxldHMAkFjKkPF2pV2QgDBs\"",
		"mtime": "2026-12-21T09:29:10.369Z",
		"size": 267,
		"path": "../public/assets/useNavigate-nlOt26gy.js"
	},
	"/assets/useQuery-h-MOiMXO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2289-fxqOKRvRFNeEFHbK+gATa1ozbu4\"",
		"mtime": "2026-12-21T09:29:10.371Z",
		"size": 8841,
		"path": "../public/assets/useQuery-h-MOiMXO.js"
	},
	"/assets/users-h1KXEalp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-ElW9oTJ9EWWULVL+pfM1LKIw08Q\"",
		"mtime": "2026-12-21T09:29:10.374Z",
		"size": 294,
		"path": "../public/assets/users-h1KXEalp.js"
	},
	"/assets/useSearch-BHwk8LSJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da-fSiJdFzflZuzGAp11hp6jOQ1Dpg\"",
		"mtime": "2026-12-21T09:29:10.372Z",
		"size": 218,
		"path": "../public/assets/useSearch-BHwk8LSJ.js"
	},
	"/assets/verify-email-DFabCM0D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110e-ak68jDngwED7u0gEtAgno4DAgXU\"",
		"mtime": "2026-12-21T09:29:10.376Z",
		"size": 4366,
		"path": "../public/assets/verify-email-DFabCM0D.js"
	},
	"/assets/verify-C5e3ILiQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ac3-jgM2tbIbNdwHjuN1R8qPp3nLsWI\"",
		"mtime": "2026-12-21T09:29:10.374Z",
		"size": 2755,
		"path": "../public/assets/verify-C5e3ILiQ.js"
	},
	"/assets/x-C48i0lBa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-WnTrXNKluryJ3tZBha8jCB1uWXg\"",
		"mtime": "2026-12-21T09:29:10.378Z",
		"size": 142,
		"path": "../public/assets/x-C48i0lBa.js"
	},
	"/assets/_-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-21T09:29:10.266Z",
		"size": 48,
		"path": "../public/assets/_-CAIeH5mq.js"
	},
	"/assets/_slug-CYZf7AFY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f78-SFd6aL2DsXfGEWHhnGqPLQ0MFNQ\"",
		"mtime": "2026-12-21T09:29:10.268Z",
		"size": 12152,
		"path": "../public/assets/_slug-CYZf7AFY.js"
	},
	"/assets/_orderId-Bn0W3GeS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28b1-yXsyUjhONMGMsDfanB9Wj/pJZ5U\"",
		"mtime": "2026-12-21T09:29:10.268Z",
		"size": 10417,
		"path": "../public/assets/_orderId-Bn0W3GeS.js"
	},
	"/assets/_ticketId-5J94ZiJh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29a4-gJ27Jo0yyR0Med58hrkGrjaJnZw\"",
		"mtime": "2026-12-21T09:29:10.271Z",
		"size": 10660,
		"path": "../public/assets/_ticketId-5J94ZiJh.js"
	},
	"/videos/dettyconnect-hero.mp4": {
		"type": "video/mp4",
		"etag": "\"369d7-rAPRmUk6jhi7J/Ao74HtJV4iNsg\"",
		"mtime": "2026-12-08T09:20:25.982Z",
		"size": 223703,
		"path": "../public/videos/dettyconnect-hero.mp4"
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
	"/images/event-01-hype-18-dec-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"f965-jtTs85gfw4GZxePuHvDSn3z74DA\"",
		"mtime": "2026-11-30T06:54:37.147Z",
		"size": 63845,
		"path": "../public/images/event-01-hype-18-dec-2026.jpg"
	},
	"/images/event-detty-dec-fest.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-12-08T09:20:25.887Z",
		"size": 47966,
		"path": "../public/images/event-detty-dec-fest.jpg"
	},
	"/images/event-05-lagos-dec-18-to-30-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-11-30T06:54:37.336Z",
		"size": 47966,
		"path": "../public/images/event-05-lagos-dec-18-to-30-2026.jpg"
	},
	"/images/event-dj-thinez.jpg": {
		"type": "image/jpeg",
		"etag": "\"7b7c-SfTuaK3IaHgbsaG2/2C1X3PFgEY\"",
		"mtime": "2026-12-08T08:53:36.792Z",
		"size": 31612,
		"path": "../public/images/event-dj-thinez.jpg"
	},
	"/images/event-04-trademark-cebu-28-dec.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1a2-YhtfwGqW9ppDh2EkbUjAiQ3EVQI\"",
		"mtime": "2026-11-30T06:54:37.294Z",
		"size": 53666,
		"path": "../public/images/event-04-trademark-cebu-28-dec.jpg"
	},
	"/images/event-circus-december.jpg": {
		"type": "image/jpeg",
		"etag": "\"d1a2-YhtfwGqW9ppDh2EkbUjAiQ3EVQI\"",
		"mtime": "2026-12-08T08:53:36.767Z",
		"size": 53666,
		"path": "../public/images/event-circus-december.jpg"
	},
	"/images/event-hypekid.jpg": {
		"type": "image/jpeg",
		"etag": "\"f965-jtTs85gfw4GZxePuHvDSn3z74DA\"",
		"mtime": "2026-12-08T08:53:36.741Z",
		"size": 63845,
		"path": "../public/images/event-hypekid.jpg"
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
	"/images/afrobeats-festival.png": {
		"type": "image/png",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-19T10:39:53.735Z",
		"size": 2266680,
		"path": "../public/images/afrobeats-festival.png"
	},
	"/images/hero-crowd-02.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b458c-l3sroFAchQRPfbwnJU25m9uoLho\"",
		"mtime": "2026-11-30T13:28:13.802Z",
		"size": 1787276,
		"path": "../public/images/hero-crowd-02.jpg"
	},
	"/images/hero-crowd-01.jpg": {
		"type": "image/jpeg",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-30T13:28:13.541Z",
		"size": 2266680,
		"path": "../public/images/hero-crowd-01.jpg"
	},
	"/images/hero-crowd-03.jpg": {
		"type": "image/jpeg",
		"etag": "\"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU\"",
		"mtime": "2026-11-30T13:28:13.891Z",
		"size": 2310206,
		"path": "../public/images/hero-crowd-03.jpg"
	},
	"/images/lagos-cruise.png": {
		"type": "image/png",
		"etag": "\"236381-hd1VsaNI0K7f/WWyfiMRirrFbFA\"",
		"mtime": "2026-11-19T10:39:53.811Z",
		"size": 2319233,
		"path": "../public/images/lagos-cruise.png"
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
