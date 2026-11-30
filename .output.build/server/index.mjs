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
	"/assets/account-B2dCGoJf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c3-Gi50CetIKaPacYbVJQLpVd65XUY\"",
		"mtime": "2026-11-30T09:42:15.007Z",
		"size": 10435,
		"path": "../public/assets/account-B2dCGoJf.js"
	},
	"/assets/admin-C9jlls4O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4103-3LySqHVr9f59s7ZZRaSY7oQXbS8\"",
		"mtime": "2026-11-30T09:42:15.014Z",
		"size": 16643,
		"path": "../public/assets/admin-C9jlls4O.js"
	},
	"/images/event-05-lagos-dec-18-to-30-2026.jpg": {
		"type": "image/jpeg",
		"etag": "\"bb5e-EHWGU8qTU3rWu6w5jWbbSOfpluo\"",
		"mtime": "2026-11-30T06:54:37.336Z",
		"size": 47966,
		"path": "../public/images/event-05-lagos-dec-18-to-30-2026.jpg"
	},
	"/assets/AnimatePresence-CZ2PBJUl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1384-MflhkmXRX1V5SVM6S/1QxGLloBs\"",
		"mtime": "2026-11-30T09:42:14.962Z",
		"size": 4996,
		"path": "../public/assets/AnimatePresence-CZ2PBJUl.js"
	},
	"/assets/apply-Cp67y1vE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1057-LJASJY+mgZDJi/BBezL2M9BrRnI\"",
		"mtime": "2026-11-30T09:42:15.024Z",
		"size": 4183,
		"path": "../public/assets/apply-Cp67y1vE.js"
	},
	"/assets/arrow-left-DHkk9E7e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-mXFi7XZHyJftCWMhGMuX9/3z0xk\"",
		"mtime": "2026-11-30T09:42:15.030Z",
		"size": 153,
		"path": "../public/assets/arrow-left-DHkk9E7e.js"
	},
	"/assets/arrow-right-Cp8YOzQO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-q+aDpYiNbOwo60X62/uD0JR0nGQ\"",
		"mtime": "2026-11-30T09:42:15.034Z",
		"size": 153,
		"path": "../public/assets/arrow-right-Cp8YOzQO.js"
	},
	"/assets/auth-middleware-JDjVgB0Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-E5N3ct+04FLjw+DnBCmxYLSbRrU\"",
		"mtime": "2026-11-30T09:42:15.056Z",
		"size": 332,
		"path": "../public/assets/auth-middleware-JDjVgB0Q.js"
	},
	"/assets/browser-Bg25_sDh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5bb5-e3s3wmPUZJZZ3aI9OoV3R4Ssaho\"",
		"mtime": "2026-11-30T09:42:15.069Z",
		"size": 23477,
		"path": "../public/assets/browser-Bg25_sDh.js"
	},
	"/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"716-VXn7odv7DI4z4oj1xWcjxo01t4g\"",
		"mtime": "2026-11-30T09:42:15.084Z",
		"size": 1814,
		"path": "../public/assets/bun-sqlite-dialect-C1xgdqho-DPng9yVu.js"
	},
	"/assets/badge-CPqnwALe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2521-JAMYKrpbWrAnKaNerO725exFlag\"",
		"mtime": "2026-11-30T09:42:15.063Z",
		"size": 9505,
		"path": "../public/assets/badge-CPqnwALe.js"
	},
	"/assets/auth-OTc9jCYb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fce2-Yln3fUja1zNvZTKRwKUAOU9RDHU\"",
		"mtime": "2026-11-30T09:42:15.045Z",
		"size": 392418,
		"path": "../public/assets/auth-OTc9jCYb.js"
	},
	"/images/detty-december-stage.png": {
		"type": "image/png",
		"etag": "\"1b458c-l3sroFAchQRPfbwnJU25m9uoLho\"",
		"mtime": "2026-11-19T10:39:53.770Z",
		"size": 1787276,
		"path": "../public/images/detty-december-stage.png"
	},
	"/assets/button-hofZgKZy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514-aIl/Y7TMEOHynMrh9AjcLjuHn84\"",
		"mtime": "2026-11-30T09:42:15.092Z",
		"size": 1300,
		"path": "../public/assets/button-hofZgKZy.js"
	},
	"/assets/card-yt8IM1hD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42e-H/716XJZPetVJahd2RchHhJAE4k\"",
		"mtime": "2026-11-30T09:42:15.099Z",
		"size": 1070,
		"path": "../public/assets/card-yt8IM1hD.js"
	},
	"/assets/checkin-CMRmIIlo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25d6-VkBVVpDFGopwMER3gebl3DPUFBY\"",
		"mtime": "2026-11-30T09:42:15.107Z",
		"size": 9686,
		"path": "../public/assets/checkin-CMRmIIlo.js"
	},
	"/assets/compiled-query-Chk-cBhE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-reyPWfAZYpyWe15w5RLW5ggMksM\"",
		"mtime": "2026-11-30T09:42:15.129Z",
		"size": 187,
		"path": "../public/assets/compiled-query-Chk-cBhE.js"
	},
	"/assets/circle-check-big-BGVJpRMu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b-ag1rfBFneH6Fu56SDqNCvaGK5b4\"",
		"mtime": "2026-11-30T09:42:15.117Z",
		"size": 379,
		"path": "../public/assets/circle-check-big-BGVJpRMu.js"
	},
	"/assets/clock-CY_XEofy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d-fxRGepfRL3dhLKglXLYFJp2qZIM\"",
		"mtime": "2026-11-30T09:42:15.124Z",
		"size": 157,
		"path": "../public/assets/clock-CY_XEofy.js"
	},
	"/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd1-uxKSBef2yP3qnSgDEenz+8fDwNo\"",
		"mtime": "2026-11-30T09:42:15.133Z",
		"size": 3025,
		"path": "../public/assets/d1-sqlite-dialect-CFQyWgtB-Dt_cPp3d.js"
	},
	"/assets/db-http-HiILcbo3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"289-MWtDW6NBBl7GR6o+JBRK1lKl3fA\"",
		"mtime": "2026-11-30T09:42:15.137Z",
		"size": 649,
		"path": "../public/assets/db-http-HiILcbo3.js"
	},
	"/assets/discover-BS6-LGhW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2330-iT/wF8oM7VTgYBzUswAajXhEnJM\"",
		"mtime": "2026-11-30T09:42:15.142Z",
		"size": 9008,
		"path": "../public/assets/discover-BS6-LGhW.js"
	},
	"/assets/dist-Bh6kMvvE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d29-fsrhHCcgAfHCKKAvGOTsKDJMTBE\"",
		"mtime": "2026-11-30T09:42:15.160Z",
		"size": 7465,
		"path": "../public/assets/dist-Bh6kMvvE.js"
	},
	"/assets/dist-BmxTQJ9b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ca2-SQhD4S0Pam5WngFU+BrTlx+tWTo\"",
		"mtime": "2026-11-30T09:42:15.166Z",
		"size": 7330,
		"path": "../public/assets/dist-BmxTQJ9b.js"
	},
	"/assets/dist-CteXRH9E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1593-qX8D1rZgIP9A6lc+4wx1gCgXzzs\"",
		"mtime": "2026-11-30T09:42:15.181Z",
		"size": 5523,
		"path": "../public/assets/dist-CteXRH9E.js"
	},
	"/assets/dist-Cc_MVeo1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151a0-C/r0JH1TOI9gOGuf5B5+b5r/snw\"",
		"mtime": "2026-11-30T09:42:15.172Z",
		"size": 86432,
		"path": "../public/assets/dist-Cc_MVeo1.js"
	},
	"/assets/dist-Lz7kWAcj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f95-EI08NI7F+JgKvOM8fDbemwD1JuE\"",
		"mtime": "2026-11-30T09:42:15.190Z",
		"size": 90005,
		"path": "../public/assets/dist-Lz7kWAcj.js"
	},
	"/assets/dist-RK4gtGWf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c3-hWTZzvOAPHT0jy+TsrgHDz+hgsg\"",
		"mtime": "2026-11-30T09:42:15.199Z",
		"size": 707,
		"path": "../public/assets/dist-RK4gtGWf.js"
	},
	"/assets/dollar-sign-CgdlT4VM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-vmUSEadfm1JISUACXQ85jZkkC30\"",
		"mtime": "2026-11-30T09:42:15.203Z",
		"size": 207,
		"path": "../public/assets/dollar-sign-CgdlT4VM.js"
	},
	"/assets/dist-BLaN1LGh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46d8-noVdndUWMCynSDF3xhbUaubpPUo\"",
		"mtime": "2026-11-30T09:42:15.151Z",
		"size": 18136,
		"path": "../public/assets/dist-BLaN1LGh.js"
	},
	"/assets/drizzle-orm-ENGFEqy_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"94c-VMqUhRaPIge/j35d0iTjI3Ohtu4\"",
		"mtime": "2026-11-30T09:42:15.216Z",
		"size": 2380,
		"path": "../public/assets/drizzle-orm-ENGFEqy_.js"
	},
	"/assets/error-ZBrQCgIs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1055-cPGPOMvXQ425YvsqpDETUolvsE8\"",
		"mtime": "2026-11-30T09:42:15.224Z",
		"size": 4181,
		"path": "../public/assets/error-ZBrQCgIs.js"
	},
	"/assets/es2015-Dm8g-0EZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5817-xKoERgJRqQCaZMwdBCMIetX7hkE\"",
		"mtime": "2026-11-30T09:42:15.229Z",
		"size": 22551,
		"path": "../public/assets/es2015-Dm8g-0EZ.js"
	},
	"/assets/eye-C3gvrLtS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-lovwmxz79RVwyVJc2ut6JDDHpqM\"",
		"mtime": "2026-11-30T09:42:15.233Z",
		"size": 244,
		"path": "../public/assets/eye-C3gvrLtS.js"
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
	},
	"/images/afrobeats-festival.png": {
		"type": "image/png",
		"etag": "\"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M\"",
		"mtime": "2026-11-19T10:39:53.735Z",
		"size": 2266680,
		"path": "../public/images/afrobeats-festival.png"
	},
	"/assets/factory-B9xBGdGE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab65-etzIc6rwQJZc3o6MnpGtjcRIvFQ\"",
		"mtime": "2026-11-30T09:42:15.241Z",
		"size": 43877,
		"path": "../public/assets/factory-B9xBGdGE.js"
	},
	"/assets/format-Bz18hgaL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U\"",
		"mtime": "2026-11-30T09:42:15.248Z",
		"size": 19258,
		"path": "../public/assets/format-Bz18hgaL.js"
	},
	"/assets/input-Bh0u9Z23.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271-o2Bcpe2epchiD+xZLFG3OEQJm9Y\"",
		"mtime": "2026-11-30T09:42:15.257Z",
		"size": 625,
		"path": "../public/assets/input-Bh0u9Z23.js"
	},
	"/assets/kysely-adapter-CnVUqRpm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d-ZC6XRWlXfVyuLeQGbvP1a6FLSAA\"",
		"mtime": "2026-11-30T09:42:15.264Z",
		"size": 93,
		"path": "../public/assets/kysely-adapter-CnVUqRpm.js"
	},
	"/assets/label-DwpOtZHI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b1-IrDDfPZLSva1l8XEXyxpoccAaIM\"",
		"mtime": "2026-11-30T09:42:15.274Z",
		"size": 689,
		"path": "../public/assets/label-DwpOtZHI.js"
	},
	"/assets/lazyRouteComponent-CRUeTLl6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e75-uo7rIwZ1L/xPrZlgt8RNDhiUo/I\"",
		"mtime": "2026-11-30T09:42:15.280Z",
		"size": 3701,
		"path": "../public/assets/lazyRouteComponent-CRUeTLl6.js"
	},
	"/assets/loader-circle-2Gxjbcrw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84-lC/s0+DfhFd3Nob39YUC5uDAkro\"",
		"mtime": "2026-11-30T09:42:15.285Z",
		"size": 132,
		"path": "../public/assets/loader-circle-2Gxjbcrw.js"
	},
	"/assets/login-DdBZQ849.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1467-v8ZkT9sCh0Rd3OUMiNaNvQwhbeg\"",
		"mtime": "2026-11-30T09:42:15.292Z",
		"size": 5223,
		"path": "../public/assets/login-DdBZQ849.js"
	},
	"/assets/mail-6-5e1AQM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d1-e5Phqdt/M+plq8RjGJkdkksv1zs\"",
		"mtime": "2026-11-30T09:42:15.301Z",
		"size": 721,
		"path": "../public/assets/mail-6-5e1AQM.js"
	},
	"/assets/map-pin-Bul7_LAI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-OOKEsQENTbb+TqGmneVJRfWT9sc\"",
		"mtime": "2026-11-30T09:42:15.304Z",
		"size": 451,
		"path": "../public/assets/map-pin-Bul7_LAI.js"
	},
	"/assets/node-sqlite-dialect-UkBxpRTJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"715-MAMHXkZ77G8VXrJl/D2jhBYtctw\"",
		"mtime": "2026-11-30T09:42:15.310Z",
		"size": 1813,
		"path": "../public/assets/node-sqlite-dialect-UkBxpRTJ.js"
	},
	"/assets/organizer-Cvp_MU5c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4156-GIkMlnlPjvII5MXEbjecIH2ScoE\"",
		"mtime": "2026-11-30T09:42:15.313Z",
		"size": 16726,
		"path": "../public/assets/organizer-Cvp_MU5c.js"
	},
	"/assets/paystack-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-11-30T09:42:15.317Z",
		"size": 48,
		"path": "../public/assets/paystack-CAIeH5mq.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-11-30T09:42:15.324Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/index-DINZSgsI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50d87-vRS48Br86pC2KCxhqDzYPhjRQ2w\"",
		"mtime": "2026-11-30T09:42:14.954Z",
		"size": 331143,
		"path": "../public/assets/index-DINZSgsI.js"
	},
	"/assets/proxy-Bw7X0ujE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b5f-XfQ8fcHAdeoi1D51hr0cFFK4AIA\"",
		"mtime": "2026-11-30T09:42:15.334Z",
		"size": 138079,
		"path": "../public/assets/proxy-Bw7X0ujE.js"
	},
	"/assets/react-dom-Cy9KezoN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dff-NhvfLaDkL4RVQAQXHsX4Y4GCRoE\"",
		"mtime": "2026-11-30T09:42:15.337Z",
		"size": 3583,
		"path": "../public/assets/react-dom-Cy9KezoN.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-11-30T09:42:15.343Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/routes-CdBrfw1u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41aa-9mVTZsHERI3kp4fQViDyVIp0Hc4\"",
		"mtime": "2026-11-30T09:42:15.346Z",
		"size": 16810,
		"path": "../public/assets/routes-CdBrfw1u.js"
	},
	"/assets/select-Dc-bYPdw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd51-/iMUq4vUHDAaXjPJYKxibKE1Wwk\"",
		"mtime": "2026-11-30T09:42:15.355Z",
		"size": 48465,
		"path": "../public/assets/select-Dc-bYPdw.js"
	},
	"/assets/separator-CcydPNGv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"355-U2IVs52NXdprMwiGlTEUzGfIsFo\"",
		"mtime": "2026-11-30T09:42:15.360Z",
		"size": 853,
		"path": "../public/assets/separator-CcydPNGv.js"
	},
	"/assets/schema-D5ySBuTR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d15-1lCKPF3s6pbPgFUx5gbF1SX4NIU\"",
		"mtime": "2026-11-30T09:42:15.348Z",
		"size": 220437,
		"path": "../public/assets/schema-D5ySBuTR.js"
	},
	"/assets/schemas-BEoIlRg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165fc-/3I9Y1RwYNRLpT/AztcBM+SKNnw\"",
		"mtime": "2026-11-30T09:42:15.353Z",
		"size": 91644,
		"path": "../public/assets/schemas-BEoIlRg8.js"
	},
	"/assets/shield-BJCbJGPo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104-j9ea1GuJWG4xMVaeSma5DB9q9xQ\"",
		"mtime": "2026-11-30T09:42:15.368Z",
		"size": 260,
		"path": "../public/assets/shield-BJCbJGPo.js"
	},
	"/assets/signup-ECOowtzt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e9-7+VYJryXZR+VfIqPXnvvb3eBLLM\"",
		"mtime": "2026-11-30T09:42:15.370Z",
		"size": 5865,
		"path": "../public/assets/signup-ECOowtzt.js"
	},
	"/assets/sonner-DWUxmO2T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8121-5SwgDVamEHyfEDbRZJk6jSQtOTI\"",
		"mtime": "2026-11-30T09:42:15.374Z",
		"size": 33057,
		"path": "../public/assets/sonner-DWUxmO2T.js"
	},
	"/assets/sparkles-Dx_z1KPu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e2-Jfp41e2w4K8mu3SE8airl7VkNPU\"",
		"mtime": "2026-11-30T09:42:15.381Z",
		"size": 482,
		"path": "../public/assets/sparkles-Dx_z1KPu.js"
	},
	"/assets/sqlite-adapter-CPHI1FSV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f7-x0f11wuT6Err4znqm5dTsy8fSP8\"",
		"mtime": "2026-11-30T09:42:15.385Z",
		"size": 1015,
		"path": "../public/assets/sqlite-adapter-CPHI1FSV.js"
	},
	"/assets/sql-CMGg4CFX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e6-POkpIEBmTFVx6I9K85dAbm216WE\"",
		"mtime": "2026-11-30T09:42:15.381Z",
		"size": 13542,
		"path": "../public/assets/sql-CMGg4CFX.js"
	},
	"/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c510-/7XIAtyMaemN0ayR59faYzGixaM\"",
		"mtime": "2026-11-30T09:42:15.391Z",
		"size": 115984,
		"path": "../public/assets/sqlite-introspector-DeY-XxNH-7s22ssaP.js"
	},
	"/assets/star-BmErC4H6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc-nvfL615Z5dLgZ8y3V1SNWLjaieE\"",
		"mtime": "2026-11-30T09:42:15.401Z",
		"size": 460,
		"path": "../public/assets/star-BmErC4H6.js"
	},
	"/assets/string-BCSe1WZp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-+Yu5DkrG/i9xsVwjjOIPot4HSeU\"",
		"mtime": "2026-11-30T09:42:15.402Z",
		"size": 271,
		"path": "../public/assets/string-BCSe1WZp.js"
	},
	"/assets/tabs-BLzI-JPX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d50-Uwl+BuhP8eXr98D7NJGPQwaRZ2o\"",
		"mtime": "2026-11-30T09:42:15.408Z",
		"size": 7504,
		"path": "../public/assets/tabs-BLzI-JPX.js"
	},
	"/assets/textarea-Csix_a05.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"359-HoXAwaANeAjJbKu5WqFJuo0TEB8\"",
		"mtime": "2026-11-30T09:42:15.409Z",
		"size": 857,
		"path": "../public/assets/textarea-Csix_a05.js"
	},
	"/assets/styles-Ce8TEYVs.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a8c7-dhBl7pNC0NvozPoj15liInCO8lU\"",
		"mtime": "2026-11-30T09:42:15.424Z",
		"size": 108743,
		"path": "../public/assets/styles-Ce8TEYVs.css"
	},
	"/assets/_-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-11-30T09:42:14.975Z",
		"size": 48,
		"path": "../public/assets/_-CAIeH5mq.js"
	},
	"/assets/verify-Cl5gyq3x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9ed-EUwRgY+OSwKP5G8XK6fxrgGX2Ko\"",
		"mtime": "2026-11-30T09:42:15.413Z",
		"size": 2541,
		"path": "../public/assets/verify-Cl5gyq3x.js"
	},
	"/assets/_slug-CcoiSlp6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"285d-OlYvZkWQx2l5DIB6e0ZgnesLZDw\"",
		"mtime": "2026-11-30T09:42:14.990Z",
		"size": 10333,
		"path": "../public/assets/_slug-CcoiSlp6.js"
	},
	"/assets/_orderId-gLoWeJoj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fdf-Y/kNA25Z+PyFKGzoc0K0/gLYB7E\"",
		"mtime": "2026-11-30T09:42:14.982Z",
		"size": 8159,
		"path": "../public/assets/_orderId-gLoWeJoj.js"
	},
	"/assets/_ticketId-B3ks4pkF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28fe-3SAcipsAiE4bcslqefHN16fojZA\"",
		"mtime": "2026-11-30T09:42:15.003Z",
		"size": 10494,
		"path": "../public/assets/_ticketId-B3ks4pkF.js"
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
