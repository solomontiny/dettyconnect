import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import { n as getAuth } from "./auth-B3j7HuxW.mjs";
import {
  n as createMiddleware,
  r as getRequest,
  t as createCsrfMiddleware,
} from "./createCsrfMiddleware-dZGoyEcj.mjs";
import { t as renderErrorPage } from "./ssr.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/start-CP6U7Euz.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
  for (let i = 0, len = serializationAdapters.length; i < len; i++) {
    const current = serializationAdapters[i];
    if (!deduped.has(current)) {
      deduped.add(current);
      if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
    }
  }
}
var createStart = (getOptions) => {
  return {
    getOptions: async () => {
      const options = await getOptions();
      if (options.serializationAdapters) {
        const deduped = /* @__PURE__ */ new Set();
        dedupeSerializationAdapters(deduped, options.serializationAdapters);
        options.serializationAdapters = Array.from(deduped);
      }
      return options;
    },
    createMiddleware,
  };
};
var attachSupabaseAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
function isNewSupabaseApiKey(value) {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0,
    );
    if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if (
      isNewSupabaseApiKey(supabaseKey) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    )
      headers.delete("Authorization");
    headers.set("apikey", supabaseKey);
    return fetch(input, {
      ...init,
      headers,
    });
  };
}
function getSupabaseConfig(env) {
  const SUPABASE_URL = env?.SUPABASE_URL ?? processModule.env["SUPABASE_URL"];
  const SUPABASE_PUBLISHABLE_KEY =
    env?.SUPABASE_PUBLISHABLE_KEY ?? processModule.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    const message = `Missing Supabase environment variable(s): ${[...(!SUPABASE_URL ? ["SUPABASE_URL"] : []), ...(!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : [])].join(", ")}. Connect Supabase in Lovable Cloud.`;
    console.error(`[Supabase] ${message}`);
    throw new Error(message);
  }
  return {
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
  };
}
var requireSupabaseAuth = createMiddleware({ type: "function" }).server(async ({ next, env }) => {
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = getSupabaseConfig(env);
  const request = getRequest();
  if (!request?.headers)
    return next({
      context: {
        supabase: createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
          global: { fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY) },
          auth: {
            storage: void 0,
            persistSession: false,
            autoRefreshToken: false,
          },
        }),
        userId: null,
        claims: {},
      },
    });
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer "))
    return next({
      context: {
        supabase: createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
          global: { fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY) },
          auth: {
            storage: void 0,
            persistSession: false,
            autoRefreshToken: false,
          },
        }),
        userId: null,
        claims: {},
      },
    });
  const token = authHeader.replace("Bearer ", "");
  if (!token || token.split(".").length !== 3)
    return next({
      context: {
        supabase: createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
          global: { fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY) },
          auth: {
            storage: void 0,
            persistSession: false,
            autoRefreshToken: false,
          },
        }),
        userId: null,
        claims: {},
      },
    });
  const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    global: {
      fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY),
      headers: { Authorization: `Bearer ${token}` },
    },
    auth: {
      storage: void 0,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  const { data, error } = await supabase.auth.getClaims(token);
  if (error || !data?.claims || !data.claims.sub)
    return next({
      context: {
        supabase,
        userId: null,
        claims: {},
      },
    });
  return next({
    context: {
      supabase,
      userId: data.claims.sub,
      claims: data.claims,
    },
  });
});
var _authClient;
var _initPromise;
async function createAuthClientInstance() {
  const { createAuthClient } = await import("./react-BB-pZho8.mjs");
  return createAuthClient({ baseURL: "http://localhost:5173" });
}
function getAuthClient() {
  if (_authClient) return Promise.resolve(_authClient);
  if (!_initPromise)
    _initPromise = createAuthClientInstance().then((client) => {
      _authClient = client;
      return client;
    });
  return _initPromise;
}
function createMethodProxy(prop) {
  return async (...args) => {
    const client = await getAuthClient();
    const method = client[prop];
    if (typeof method !== "function") throw new Error(`authClient.${prop} is not a function`);
    return method.apply(client, args);
  };
}
var methodNames = [
  "signUp",
  "signIn",
  "signOut",
  "getSession",
  "forgetPassword",
  "resetPassword",
  "verifyEmail",
  "changeEmail",
  "changePassword",
  "deleteUser",
  "linkSocial",
  "unlinkSocial",
  "listSessions",
  "revokeSession",
  "revokeAllSessions",
  "updateUser",
];
var authClient = new Proxy(
  {},
  {
    get(_, prop, receiver) {
      if (typeof prop === "symbol")
        return getAuthClient().then((client) => Reflect.get(client, prop, receiver));
      if (methodNames.includes(prop)) return createMethodProxy(prop);
      return getAuthClient().then((client) => Reflect.get(client, prop, receiver));
    },
  },
);
var attachAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const session = await (await authClient.getSession)();
  return next({
    headers: session.data?.session ? { Authorization: `Bearer ${session.data.session.token}` } : {},
  });
});
var requireAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const request = getRequest();
  if (!request?.headers)
    return next({
      context: {
        user: null,
        session: null,
      },
    });
  const session = await (await getAuth()).api.getSession({ headers: request.headers });
  return next({
    context: {
      user: session?.user ?? null,
      session: session?.session ?? null,
    },
  });
});
var errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) throw error;
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});
var csrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var startInstance = createStart(() => ({
  functionMiddleware: [attachSupabaseAuth, requireSupabaseAuth, attachAuth, requireAuth],
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
//#endregion
export { startInstance };
