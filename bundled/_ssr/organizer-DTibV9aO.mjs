import { t as supabase } from "./client-SAOWSTXM.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import {
  n as getOrganizerId,
  o as requireOrganizer,
  s as requireOrganizerOwnership,
  t as assertAuthorized,
} from "./authz-CZaqYywk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organizer-DTibV9aO.js
var getOrganizerEvents_createServerFn_handler = createServerRpc(
  {
    id: "a3aa7d3fa2240e02d3c4f071f61f094c9dea1538b2403dc85bb7073e6c2efe4e",
    name: "getOrganizerEvents",
    filename: "src/routes/organizer.tsx",
  },
  (opts) => getOrganizerEvents.__executeServer(opts),
);
var getOrganizerEvents = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getOrganizerEvents_createServerFn_handler, async ({ context }) => {
    if (!(await requireOrganizer(context)).authorized) return [];
    const organizerId = await getOrganizerId(context);
    if (!organizerId.organizerId) return [];
    const { data: events, error } = await supabase
      .from("events")
      .select(
        `
        *,
        ticket_types (id, name, price_ngn, total_quantity, max_per_customer, sales_start_at, sales_end_at),
        orders (id, amount_ngn, payment_status),
        tickets (id)
      `,
      )
      .eq("organizer_id", organizerId.organizerId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return events.map((e) => ({
      ...e,
      _count: {
        tickets: e.tickets?.length ?? 0,
        orders: e.orders?.length ?? 0,
      },
      revenue:
        e.orders
          ?.filter((o) => o.payment_status === "paid")
          .reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0,
    }));
  });
var getOrganizerStats_createServerFn_handler = createServerRpc(
  {
    id: "245df188f80f05d6f7f8be6c22604eaa2f8d95d985a282b5fc26d626e10dd5e3",
    name: "getOrganizerStats",
    filename: "src/routes/organizer.tsx",
  },
  (opts) => getOrganizerStats.__executeServer(opts),
);
var getOrganizerStats = createServerFn({ method: "GET" })
  .validator((_) => {})
  .handler(getOrganizerStats_createServerFn_handler, async ({ context }) => {
    if (!(await requireOrganizer(context)).authorized)
      return {
        totalEvents: 0,
        publishedEvents: 0,
        totalTickets: 0,
        totalRevenue: 0,
      };
    const organizerId = await getOrganizerId(context);
    if (!organizerId.organizerId)
      return {
        totalEvents: 0,
        publishedEvents: 0,
        totalTickets: 0,
        totalRevenue: 0,
      };
    const { data: events } = await supabase
      .from("events")
      .select("id, status, tickets (id), orders (amount_ngn, payment_status)")
      .eq("organizer_id", organizerId.organizerId);
    return {
      totalEvents: events?.length ?? 0,
      publishedEvents: events?.filter((e) => e.status === "published").length ?? 0,
      totalTickets: events?.reduce((sum, e) => sum + (e.tickets?.length ?? 0), 0) ?? 0,
      totalRevenue:
        events?.reduce(
          (sum, e) =>
            sum +
            (e.orders
              ?.filter((o) => o.payment_status === "paid")
              .reduce((s, o) => s + o.amount_ngn, 0) ?? 0),
          0,
        ) ?? 0,
    };
  });
var createEvent_createServerFn_handler = createServerRpc(
  {
    id: "dad10cd5b8be7d0bb82119a524483d3ddf74cf4094b71c4449f441d6e88fb163",
    name: "createEvent",
    filename: "src/routes/organizer.tsx",
  },
  (opts) => createEvent.__executeServer(opts),
);
var createEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(createEvent_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireOrganizer(context);
    assertAuthorized(authResult);
    const organizerResult = await getOrganizerId(context);
    if (!organizerResult.organizerId) throw new Error("Not an organizer");
    const slug =
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString(36);
    const { data: event, error } = await supabase
      .from("events")
      .insert({
        organizer_id: organizerResult.organizerId,
        name: data.name,
        slug,
        description: data.description,
        category: data.category,
        starts_at: data.starts_at,
        ends_at: data.ends_at,
        venue: data.venue,
        address: data.address,
        city: data.city,
        status: "draft",
      })
      .select()
      .single();
    if (error) throw error;
    return event;
  });
var updateEvent_createServerFn_handler = createServerRpc(
  {
    id: "fb950d4e501859c9fe7bb78c0b46b045a2dce55dc8db37ba9e53df609afbc46f",
    name: "updateEvent",
    filename: "src/routes/organizer.tsx",
  },
  (opts) => updateEvent.__executeServer(opts),
);
var updateEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(updateEvent_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireOrganizer(context);
    assertAuthorized(authResult);
    const { id, ...updates } = data;
    const ownershipResult = await requireOrganizerOwnership(context, id);
    assertAuthorized(ownershipResult);
    const { data: event, error } = await supabase
      .from("events")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return event;
  });
var deleteEvent_createServerFn_handler = createServerRpc(
  {
    id: "78744144f042ad2ac8d162df4ca2f9bda9088390f94fdf934a24f1a0e1503d68",
    name: "deleteEvent",
    filename: "src/routes/organizer.tsx",
  },
  (opts) => deleteEvent.__executeServer(opts),
);
var deleteEvent = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(deleteEvent_createServerFn_handler, async ({ data, context }) => {
    const authResult = await requireOrganizer(context);
    assertAuthorized(authResult);
    const ownershipResult = await requireOrganizerOwnership(context, data.id);
    assertAuthorized(ownershipResult);
    const { error } = await supabase.from("events").delete().eq("id", data.id);
    if (error) throw error;
    return { success: true };
  });
//#endregion
export {
  createEvent_createServerFn_handler,
  deleteEvent_createServerFn_handler,
  getOrganizerEvents_createServerFn_handler,
  getOrganizerStats_createServerFn_handler,
  updateEvent_createServerFn_handler,
};
