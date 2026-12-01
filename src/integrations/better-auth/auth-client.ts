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
  return (import.meta as any).env?.VITE_BETTER_AUTH_URL ?? "http://localhost:5173";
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

function createMethodProxy(prop: string) {
  return async (...args: any[]) => {
    const client = await getAuthClient();
    const method = (client as any)[prop];
    if (typeof method !== "function") {
      throw new Error(`authClient.${prop} is not a function`);
    }
    return method.apply(client, args);
  };
}

const methodNames = [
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
] as const;

export const authClient = new Proxy({} as Record<string, any>, {
  get(_, prop, receiver) {
    if (typeof prop === "symbol") {
      return getAuthClient().then((client) => Reflect.get(client, prop, receiver));
    }
    if (methodNames.includes(prop as any)) {
      return createMethodProxy(prop);
    }
    return getAuthClient().then((client) => Reflect.get(client, prop, receiver));
  },
});