globalThis.__nitro_main__ = import.meta.url;
import {
  n as HTTPError,
  r as defineLazyEventHandler,
  t as H3Core,
} from "./_libs/h3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) return mod.fetch(req);
      if (!promise) promise = loader().then((_mod) => (mod = _mod.default || _mod));
      return promise.then((mod) => mod.fetch(req));
    },
  };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
  "/assets/admin-BjErNSWu.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"3ca0-LkEhV1GvmpeKc/prwr+iUzIb9TY"',
    mtime: "2026-11-27T22:13:49.763Z",
    size: 15520,
    path: "../public/assets/admin-BjErNSWu.js",
  },
  "/favicon.ico": {
    type: "image/vnd.microsoft.icon",
    etag: '"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y"',
    mtime: "2026-11-19T10:39:53.704Z",
    size: 20373,
    path: "../public/favicon.ico",
  },
  "/DETTYCONNECT-logo-transparent.png": {
    type: "image/png",
    etag: '"4b0-NarF+TrPStsU79MM4lA1veoamzg"',
    mtime: "2026-11-25T06:43:51.491Z",
    size: 1200,
    path: "../public/DETTYCONNECT-logo-transparent.png",
  },
  "/assets/account-BG_x0gMA.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"28e8-WlAk4QP1Le4daGD0rq47Jx6Avsg"',
    mtime: "2026-11-27T22:13:49.761Z",
    size: 10472,
    path: "../public/assets/account-BG_x0gMA.js",
  },
  "/assets/arrow-left-w-8-4Nto.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"99-7gB+jtg9fc3AUAc/aosb5umKPgM"',
    mtime: "2026-11-27T22:13:49.766Z",
    size: 153,
    path: "../public/assets/arrow-left-w-8-4Nto.js",
  },
  "/assets/apply-DnTw6prq.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"11ee-+POF8BYjcCWiwV3P9Vsys8XKJRM"',
    mtime: "2026-11-27T22:13:49.764Z",
    size: 4590,
    path: "../public/assets/apply-DnTw6prq.js",
  },
  "/assets/badge-n_ceC7Cw.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"329-BdZbwUqZtczIBkFA0a4KKM7PqgQ"',
    mtime: "2026-11-27T22:13:49.768Z",
    size: 809,
    path: "../public/assets/badge-n_ceC7Cw.js",
  },
  "/assets/arrow-right-DxAbnVzL.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"99-R7bhov+OXRMT/zX0hlOrrQrq3n4"',
    mtime: "2026-11-27T22:13:49.766Z",
    size: 153,
    path: "../public/assets/arrow-right-DxAbnVzL.js",
  },
  "/assets/browser-jQh1_glh.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"5bb5-6bGJfRtIeQ6kmfjbgFeN06P0eOg"',
    mtime: "2026-11-27T22:13:49.770Z",
    size: 23477,
    path: "../public/assets/browser-jQh1_glh.js",
  },
  "/assets/card-DPEUi9hW.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"443-jz5mdt2dwihmqQ7MA3mGno5Hs8I"',
    mtime: "2026-11-27T22:13:49.772Z",
    size: 1091,
    path: "../public/assets/card-DPEUi9hW.js",
  },
  "/favicon.png": {
    type: "image/png",
    etag: '"79a-7YdPODJ8Ml40lb/CMQk+YlzuAy4"',
    mtime: "2026-11-26T07:57:39.445Z",
    size: 1946,
    path: "../public/favicon.png",
  },
  "/assets/circle-alert-BWygl1ge.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"ee-zXDI7aIgvlAAow+byAUM82QFwcw"',
    mtime: "2026-11-27T22:13:49.777Z",
    size: 238,
    path: "../public/assets/circle-alert-BWygl1ge.js",
  },
  "/robots.txt": {
    type: "text/plain; charset=utf-8",
    etag: '"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ"',
    mtime: "2026-11-19T10:39:53.871Z",
    size: 174,
    path: "../public/robots.txt",
  },
  "/assets/button-DYdiiTDo.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"530-0ggDYI7Eu2LX7aJstREPHJ9ofDY"',
    mtime: "2026-11-27T22:13:49.770Z",
    size: 1328,
    path: "../public/assets/button-DYdiiTDo.js",
  },
  "/assets/circle-check-big-4DjB80Ku.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b6-hjt4o/wlLkcKHBdN91jzOwT2efw"',
    mtime: "2026-11-27T22:13:49.779Z",
    size: 182,
    path: "../public/assets/circle-check-big-4DjB80Ku.js",
  },
  "/assets/clock-BH9JBD6M.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"9d-ngeCBU7DETiEfCm+1FgrQbDBN/w"',
    mtime: "2026-11-27T22:13:49.779Z",
    size: 157,
    path: "../public/assets/clock-BH9JBD6M.js",
  },
  "/assets/dist-C5mE3SA1.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2df-xHVV47UN5mZqfg3qcjRcUsLs+SQ"',
    mtime: "2026-11-27T22:13:49.786Z",
    size: 735,
    path: "../public/assets/dist-C5mE3SA1.js",
  },
  "/assets/discover-B90QuDq5.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2ee3-4CTzDA5RJ45/UGBZtehvhpAXUi0"',
    mtime: "2026-11-27T22:13:49.781Z",
    size: 12003,
    path: "../public/assets/discover-B90QuDq5.js",
  },
  "/assets/dist-D_4b43nE.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1d45-M37uDy/IXGwLzgcvk/UUP7zWHgA"',
    mtime: "2026-11-27T22:13:49.788Z",
    size: 7493,
    path: "../public/assets/dist-D_4b43nE.js",
  },
  "/assets/dist-gJQQjRHq.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1cb9-CAe/KdbZ6JmBdi7pWrXmqOkEwXQ"',
    mtime: "2026-11-27T22:13:49.790Z",
    size: 7353,
    path: "../public/assets/dist-gJQQjRHq.js",
  },
  "/assets/checkin-Cqb0RLrv.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2464-qYG3rR3AV1L3kJOH0VwRzzG2BUM"',
    mtime: "2026-11-27T22:13:49.775Z",
    size: 9316,
    path: "../public/assets/checkin-Cqb0RLrv.js",
  },
  "/assets/dist-BaDHyFtq.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"154fe-K6B78JusuQBPbMKdZmtLsP3m/L4"',
    mtime: "2026-11-27T22:13:49.784Z",
    size: 87294,
    path: "../public/assets/dist-BaDHyFtq.js",
  },
  "/assets/dollar-sign-Ad49Wq2O.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"cf-x+Nd/zUAVkQGuwC/10Ocdt/kBv8"',
    mtime: "2026-11-27T22:13:49.792Z",
    size: 207,
    path: "../public/assets/dollar-sign-Ad49Wq2O.js",
  },
  "/assets/event-card-BMMRAK-o.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"e7b-MHdQ8wjbdRgFUagzMEhRAl0BQiY"',
    mtime: "2026-11-27T22:13:49.795Z",
    size: 3707,
    path: "../public/assets/event-card-BMMRAK-o.js",
  },
  "/assets/events-DPpsW8Vv.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"716-DSYLT2n8BNK5DShByY1NOlJccSw"',
    mtime: "2026-11-27T22:13:49.795Z",
    size: 1814,
    path: "../public/assets/events-DPpsW8Vv.js",
  },
  "/assets/file-text--RkUXtQU.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"175-bc9FNp/cXUiiiEmlB8ZzoNaCoiQ"',
    mtime: "2026-11-27T22:13:49.799Z",
    size: 373,
    path: "../public/assets/file-text--RkUXtQU.js",
  },
  "/assets/eye-kmWHh9xa.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"f4-SqwSwcmM7/dXH2yK0y3PivPRyCA"',
    mtime: "2026-11-27T22:13:49.798Z",
    size: 244,
    path: "../public/assets/eye-kmWHh9xa.js",
  },
  "/assets/format-Bz18hgaL.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"4b3a-wj9s0WOLm+Fw25eLUGR5kXcBz1U"',
    mtime: "2026-11-27T22:13:49.801Z",
    size: 19258,
    path: "../public/assets/format-Bz18hgaL.js",
  },
  "/assets/input-CKyn_j2f.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"28d-s8hWQ+Jw5CoRGxbhX8xU99wAsAA"',
    mtime: "2026-11-27T22:13:49.802Z",
    size: 653,
    path: "../public/assets/input-CKyn_j2f.js",
  },
  "/assets/label-S3eeukDn.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2cd-QQbCYfEgk57s1HnhyvAoq0kNJFk"',
    mtime: "2026-11-27T22:13:49.804Z",
    size: 717,
    path: "../public/assets/label-S3eeukDn.js",
  },
  "/assets/loader-circle-Cd94tOn6.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"84-b77TGx0N/yPYD1usPbDd+TDiYZM"',
    mtime: "2026-11-27T22:13:49.806Z",
    size: 132,
    path: "../public/assets/loader-circle-Cd94tOn6.js",
  },
  "/assets/login-DiFc8NTP.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1411-ESW8lQPnxv+jQ6am7qEzehfAUQ4"',
    mtime: "2026-11-27T22:13:49.806Z",
    size: 5137,
    path: "../public/assets/login-DiFc8NTP.js",
  },
  "/assets/mail-B4zXlZDY.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2d1-Cfo7gRDR8l8qSKpb35J/AW9WgLw"',
    mtime: "2026-11-27T22:13:49.808Z",
    size: 721,
    path: "../public/assets/mail-B4zXlZDY.js",
  },
  "/assets/organizer-B6-RYOGk.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"347f-iEgHU4k/AqwK1Ld106yh8XAfaZQ"',
    mtime: "2026-11-27T22:13:49.810Z",
    size: 13439,
    path: "../public/assets/organizer-B6-RYOGk.js",
  },
  "/assets/paystack-CAIeH5mq.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E"',
    mtime: "2026-11-27T22:13:49.811Z",
    size: 48,
    path: "../public/assets/paystack-CAIeH5mq.js",
  },
  "/assets/react-dom-BTlfKTOo.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"dfb-hk2ey41qFVpmU4DGEveN9LpIk5c"',
    mtime: "2026-11-27T22:13:49.818Z",
    size: 3579,
    path: "../public/assets/react-dom-BTlfKTOo.js",
  },
  "/assets/react-GitiQ0dt.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1d6c-xttla+CyHbaEgZ54OZLXoYVp98o"',
    mtime: "2026-11-27T22:13:49.814Z",
    size: 7532,
    path: "../public/assets/react-GitiQ0dt.js",
  },
  "/assets/react-Y9kSMFNU.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"79de-NRUayCKV9NkDPmXDZ2E8mKZgRpI"',
    mtime: "2026-11-27T22:13:49.816Z",
    size: 31198,
    path: "../public/assets/react-Y9kSMFNU.js",
  },
  "/assets/plus-Bb0csN4j.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"8d-YXN+rDw+RqwxstWf2qmk67PuOl0"',
    mtime: "2026-11-27T22:13:49.811Z",
    size: 141,
    path: "../public/assets/plus-Bb0csN4j.js",
  },
  "/assets/refresh-cw-B1k1YLPn.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"135-/eOkTkxKzUZpCw6NXEqUqXD1mpA"',
    mtime: "2026-11-27T22:13:49.820Z",
    size: 309,
    path: "../public/assets/refresh-cw-B1k1YLPn.js",
  },
  "/assets/rolldown-runtime-CbXtAM7H.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8"',
    mtime: "2026-11-27T22:13:49.822Z",
    size: 589,
    path: "../public/assets/rolldown-runtime-CbXtAM7H.js",
  },
  "/assets/routes-BnZZASKn.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"472f-K9EENVLtFxIn946eIol4Ou5JwGA"',
    mtime: "2026-11-27T22:13:49.822Z",
    size: 18223,
    path: "../public/assets/routes-BnZZASKn.js",
  },
  "/assets/select-1IUBdU4f.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"bd65-78IpEsdCvcpek87f52G72mubVm0"',
    mtime: "2026-11-27T22:13:49.825Z",
    size: 48485,
    path: "../public/assets/select-1IUBdU4f.js",
  },
  "/assets/separator-D0BA3sCi.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"371-YQ90JKc290A7VId7iMi6ibb/KTo"',
    mtime: "2026-11-27T22:13:49.826Z",
    size: 881,
    path: "../public/assets/separator-D0BA3sCi.js",
  },
  "/assets/map-pin-B0XVoNfO.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1c3-ADJBY7FMUxXqGXZqA4DI2ffqGpw"',
    mtime: "2026-11-27T22:13:49.808Z",
    size: 451,
    path: "../public/assets/map-pin-B0XVoNfO.js",
  },
  "/assets/share-2--9gSMyZ1.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"159-b/3suCQJ2Kv3hun8AGoKGxcEb1A"',
    mtime: "2026-11-27T22:13:49.828Z",
    size: 345,
    path: "../public/assets/share-2--9gSMyZ1.js",
  },
  "/assets/shield-DGS0Y0vV.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"104-zjOpxQZnDucSbWgPfcgC9+8+DZg"',
    mtime: "2026-11-27T22:13:49.830Z",
    size: 260,
    path: "../public/assets/shield-DGS0Y0vV.js",
  },
  "/assets/signup-CvbLopOK.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1697-lDlP5ajZ4yPgV1jna09Q5LIlw1U"',
    mtime: "2026-11-27T22:13:49.833Z",
    size: 5783,
    path: "../public/assets/signup-CvbLopOK.js",
  },
  "/assets/sonner-QxaDlIdD.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"813d-VAVtSStEV2kQlBIGUxbF8lIQTEo"',
    mtime: "2026-11-27T22:13:49.836Z",
    size: 33085,
    path: "../public/assets/sonner-QxaDlIdD.js",
  },
  "/assets/index-BvkXUw6Y.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"96879-ptPTmwjUt30CkHQor1m9qMqk6Mg"',
    mtime: "2026-11-27T22:13:49.755Z",
    size: 616569,
    path: "../public/assets/index-BvkXUw6Y.js",
  },
  "/assets/tabs-ChizBN1x.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1d71-zq5dqKpVbLZ60ADs/l93syxLPpE"',
    mtime: "2026-11-27T22:13:49.838Z",
    size: 7537,
    path: "../public/assets/tabs-ChizBN1x.js",
  },
  "/assets/styles-C6CRfSqF.css": {
    type: "text/css; charset=utf-8",
    etag: '"15702-7Z9/AEjCa/HKZ+7pS9pRCapuIrc"',
    mtime: "2026-11-27T22:13:49.842Z",
    size: 87810,
    path: "../public/assets/styles-C6CRfSqF.css",
  },
  "/assets/tslib.es6-Tae09705.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"42d-qJHuGuq51+EbLaebsBAkbj1JLbk"',
    mtime: "2026-11-27T22:13:49.839Z",
    size: 1069,
    path: "../public/assets/tslib.es6-Tae09705.js",
  },
  "/assets/useQuery-VPKejNbE.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"22a5-URQI/U7r6HhK9uAsDfx+oH1iEzs"',
    mtime: "2026-11-27T22:13:49.840Z",
    size: 8869,
    path: "../public/assets/useQuery-VPKejNbE.js",
  },
  "/assets/verify-DBmDkm_d.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"a1e-NRMVCUU7ELWjf8TMzZ80DoqMz7U"',
    mtime: "2026-11-27T22:13:49.841Z",
    size: 2590,
    path: "../public/assets/verify-DBmDkm_d.js",
  },
  "/assets/_-CAIeH5mq.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E"',
    mtime: "2026-11-27T22:13:49.757Z",
    size: 48,
    path: "../public/assets/_-CAIeH5mq.js",
  },
  "/assets/_orderId-JYNPSTId.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1e4b-8wWH/Rqrw6leZZELiURsqBB76JM"',
    mtime: "2026-11-27T22:13:49.757Z",
    size: 7755,
    path: "../public/assets/_orderId-JYNPSTId.js",
  },
  "/assets/_slug-Dn3LZmG2.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"355d-9bA0a5zdPuuJhV4EH+wLaZB5w4U"',
    mtime: "2026-11-27T22:13:49.759Z",
    size: 13661,
    path: "../public/assets/_slug-Dn3LZmG2.js",
  },
  "/assets/_ticketId-f0nEfAaI.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"280e-bJl+aK1hOJYqKlEJ/63IdqPENH0"',
    mtime: "2026-11-27T22:13:49.761Z",
    size: 10254,
    path: "../public/assets/_ticketId-f0nEfAaI.js",
  },
  "/images/detty-december-stage.png": {
    type: "image/png",
    etag: '"1b458c-l3sroFAchQRPfbwnJU25m9uoLho"',
    mtime: "2026-11-19T10:39:53.770Z",
    size: 1787276,
    path: "../public/images/detty-december-stage.png",
  },
  "/images/afrobeats-festival.png": {
    type: "image/png",
    etag: '"229638-MzcovPGeInXZl8ANWSMcg1Jkp9M"',
    mtime: "2026-11-19T10:39:53.735Z",
    size: 2266680,
    path: "../public/images/afrobeats-festival.png",
  },
  "/images/lagos-rooftop.png": {
    type: "image/png",
    etag: '"23403e-30wHGBA6iPpmUpuFBi9vRie9rFU"',
    mtime: "2026-11-19T10:39:53.870Z",
    size: 2310206,
    path: "../public/images/lagos-rooftop.png",
  },
  "/images/lagos-cruise.png": {
    type: "image/png",
    etag: '"236381-hd1VsaNI0K7f/WWyfiMRirrFbFA"',
    mtime: "2026-11-19T10:39:53.811Z",
    size: 2319233,
    path: "../public/images/lagos-cruise.png",
  },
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
var headers = (m) =>
  function headersRouteRule(event) {
    for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
  };
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [
    {
      name: "headers",
      route: "/assets/**",
      handler: headers,
      options: { "cache-control": "public, max-age=31536000, immutable" },
    },
  ];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/");
    if (s.length > 1) {
      if (s[1] === "assets")
        r.unshift({
          data: $0,
          params: { _: s.slice(2).join("/") },
        });
    }
    return r;
  };
})();
var _lazy_rH7_m6 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
  const data = {
    route: "/**",
    handler: _lazy_rH7_m6,
  };
  return (_m, p) => {
    return {
      data,
      params: { _: p.slice(1) },
    };
  };
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(
    typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2),
    res,
  );
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL))
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` }),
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
      ...(unhandled
        ? {
            status,
            unhandled: true,
          }
        : typeof error.toJSON === "function"
          ? error.toJSON()
          : {
              status,
              statusText,
              message: error.message,
            }),
    },
  };
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
  for (const handler of errorHandlers)
    try {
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
      if (errors)
        errors.push({
          error,
          context: errorCtx,
        });
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return error_handler_default(error, event);
    },
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError,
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
  return (nitroApp.hooks = new HookableCore());
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) return { routeRuleMiddleware: [] };
  const routeRules = {};
  for (const layer of m)
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object")
          currentRule.options = {
            ...currentRule.options,
            ...rule.options,
          };
        else currentRule.options = rule.options;
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params,
        };
      } else if (rule.options !== false)
        routeRules[rule.name] = {
          ...rule,
          params: layer.params,
        };
    }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort(
    (a, b) => (a.handler?.order || 0) - (b.handler?.order || 0),
  );
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) continue;
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware,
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
        context,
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
      context.waitUntil(
        nitroHooks.callHook("cloudflare:scheduled", {
          controller,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    email(message, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:email", {
          message,
          event: message,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    queue(batch, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:queue", {
          batch,
          event: batch,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    tail(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:tail", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    trace(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:trace", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
  };
}
function augmentReq(cfReq, ctx) {
  const req = cfReq;
  req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare = {
    ...req.runtime.cloudflare,
    ...ctx,
  };
  req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({
  fetch(cfRequest, env, context, url) {
    if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
  },
});
//#endregion
export { cloudflare_module_default as default };
