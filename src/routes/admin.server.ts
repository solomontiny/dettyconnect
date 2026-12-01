import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAdmin } from "@/integrations/better-auth/auth-middleware";
import { getAdminStats, getAdminUsers, getAdminEvents, getAdminOrders, updateUserRole, updateEventStatus } from "@/lib/neon-queries";

export const getAdminStatsFn = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .validator((_: void) => {})
  .handler(async ({ context }) => {
    if (!context.user?.id || !context.isAdmin) return { totalUsers: 0, totalEvents: 0, totalOrders: 0, totalRevenue: 0 };

    return getAdminStats();
  });

export const getAdminUsersFn = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .validator((search: { q?: string; role?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search, context }) => {
    if (!context.user?.id || !context.isAdmin) return { users: [] as any[], totalCount: 0, page: 1, totalPages: 0 };

    return getAdminUsers(search);
  });

export const getAdminEventsFn = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .validator((search: { q?: string; status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search, context }) => {
    if (!context.user?.id || !context.isAdmin) return { events: [] as any[], totalCount: 0, page: 1, totalPages: 0 };

    return getAdminEvents(search);
  });

export const getAdminOrdersFn = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .validator((search: { status?: string; page?: string; limit?: string }) => search)
  .handler(async ({ data: search, context }) => {
    if (!context.user?.id || !context.isAdmin) return { orders: [] as any[], totalCount: 0, page: 1, totalPages: 0 };

    return getAdminOrders(search);
  });

export const updateUserRoleFn = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { userId: string; role: string; action: "add" | "remove" }) => data)
  .handler(async ({ data, context }) => {
    if (!context.user?.id || !context.isAdmin) throw new Error("Admin access required");

    return updateUserRole(data.userId, data.role, data.action);
  });

export const updateEventStatusFn = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { eventId: string; status: string }) => data)
  .handler(async ({ data, context }) => {
    if (!context.user?.id || !context.isAdmin) throw new Error("Admin access required");

    return updateEventStatus(data.eventId, data.status);
  });