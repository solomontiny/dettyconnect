// Better Auth client for browser-side authentication
import { createAuthClient } from "better-auth/react";

let authClientInstance: ReturnType<typeof createAuthClient> | null = null;
let initPromise: Promise<ReturnType<typeof createAuthClient>> | null = null;

function getBaseURL(): string {
  // Return only the origin; Better Auth's getBaseURL$1 will append /api/auth via default basePath
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  // In SSR/build, fall back to env var or default
  const metaEnv = import.meta.env as Record<string, string | undefined>;
  return metaEnv["VITE_BETTER_AUTH_URL"] ?? "http://localhost:5173";
}

async function createAuthClientInstance(): Promise<ReturnType<typeof createAuthClient>> {
  return createAuthClient({
    baseURL: getBaseURL(),
  });
}

function getAuthClient(): Promise<ReturnType<typeof createAuthClient>> {
  if (authClientInstance) return Promise.resolve(authClientInstance);
  if (!initPromise) {
    initPromise = createAuthClientInstance().then((client) => {
      authClientInstance = client;
      return client;
    });
  }
  return initPromise;
}

// Create a proxy that lazily initializes the auth client and forwards method calls
const methodNames = [
  "getSession",
  "signUp",
  "signIn",
  "signOut",
  "requestPasswordReset",
  "resetPassword",
  "verifyEmail",
  "changeEmail",
  "changePassword",
  "deleteUser",
  "linkSocial",
  "listSessions",
  "revokeSession",
  "updateUser",
] as const;

async function callMethod(methodName: string, ...args: unknown[]) {
  const client = await getAuthClient();
  const method = client[methodName as keyof typeof client] as (
    ...args: unknown[]
  ) => Promise<unknown>;
  if (typeof method !== "function") {
    throw new Error(`authClient.${methodName} is not a function`);
  }
  return method(...args);
}

export const authClient = new Proxy(
  {} as Record<string, (...args: unknown[]) => Promise<unknown>>,
  {
    get(_target, prop) {
      if (typeof prop === "symbol") {
        return getAuthClient().then((client) => Reflect.get(client, prop, client));
      }
      if (methodNames.includes(prop as (typeof methodNames)[number])) {
        return (...args: unknown[]) => callMethod(prop, ...args);
      }
      return getAuthClient().then((client) => Reflect.get(client, prop, client));
    },
  },
) as {
  getSession: (...args: unknown[]) => Promise<unknown>;
  signUp: (...args: unknown[]) => Promise<unknown>;
  signIn: (...args: unknown[]) => Promise<unknown>;
  signOut: (...args: unknown[]) => Promise<unknown>;
  requestPasswordReset: (...args: unknown[]) => Promise<unknown>;
  resetPassword: (...args: unknown[]) => Promise<unknown>;
  verifyEmail: (...args: unknown[]) => Promise<unknown>;
  changeEmail: (...args: unknown[]) => Promise<unknown>;
  changePassword: (...args: unknown[]) => Promise<unknown>;
  deleteUser: (...args: unknown[]) => Promise<unknown>;
  linkSocial: (...args: unknown[]) => Promise<unknown>;
  listSessions: (...args: unknown[]) => Promise<unknown>;
  revokeSession: (...args: unknown[]) => Promise<unknown>;
  updateUser: (...args: unknown[]) => Promise<unknown>;
};
