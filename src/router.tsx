import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import {
  getDefaultPreferences,
  getPreferencesFromCookies,
  type UserPreferences,
} from "@/lib/i18n/config";

export const getRouter = async () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  // Read i18n preferences from cookies on the server for SSR
  let i18nPreferences: UserPreferences = getDefaultPreferences();
  if (typeof window === "undefined") {
    try {
      const { getRequest } = await import("@tanstack/start-server-core/request-response");
      const request = getRequest();
      const cookieHeader = request.headers.get("cookie") || "";
      const cookies = Object.fromEntries(
        cookieHeader.split("; ").map((pair) => {
          const [key, ...valueParts] = pair.split("=");
          return [key.trim(), valueParts.join("=").trim()];
        }),
      );
      const fromCookies = getPreferencesFromCookies(cookies);
      if (fromCookies) {
        i18nPreferences = fromCookies;
      }
    } catch {
      // getRequest() only works on the server; ignore errors on client
    }
  }

  const router = createRouter({
    routeTree,
    context: {
      queryClient,
      i18nPreferences,
    } as { queryClient: QueryClient; i18nPreferences: UserPreferences },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
