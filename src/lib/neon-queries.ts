import { db } from "./db-http";
import { sql } from "drizzle-orm";
import { type EventItem } from "./events";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toIsoString(value: unknown, fallback: string = new Date(0).toISOString()): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && value.length > 0) return value;
  return fallback;
}

function toOptionalIsoString(value: unknown): string | null {
  if (value == null) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && value.length > 0) return value;
  return null;
}

export interface EventWithDetails extends EventItem {
  organizer_id: string;
  ticket_types: Array<{
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
    reserved_quantity: number;
    sold_quantity: number;
    max_per_customer: number;
    sales_start_at: string | null;
    sales_end_at: string | null;
  }>;
  organizers: {
    business_name: string;
    contact_email: string;
    phone: string | null;
    verification_status: string;
  } | null;
}

export async function getEventBySlug(slug: string): Promise<EventWithDetails | null> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT
      e.*,
      json_agg(
        json_build_object(
          'id', tt.id,
          'name', tt.name,
          'price_ngn', tt.price_ngn,
          'total_quantity', tt.total_quantity,
          'reserved_quantity', COALESCE(tt.reserved_quantity, 0),
          'sold_quantity', COALESCE(tt.sold_quantity, 0),
          'max_per_customer', tt.max_per_customer,
          'sales_start_at', tt.sales_start_at,
          'sales_end_at', tt.sales_end_at
        )
      ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types,
      json_build_object(
        'business_name', o.business_name,
        'contact_email', o.contact_email,
        'phone', o.phone,
        'verification_status', o.verification_status
      ) AS organizers
    FROM events e
    LEFT JOIN ticket_types tt ON tt.event_id = e.id
    LEFT JOIN organizers o ON o.id = e.organizer_id
    WHERE e.slug = ${slug}
    GROUP BY e.id, o.id
  `);

  if (!result.rows[0]) return null;

  const row = result.rows[0] as Record<string, unknown>;
  const rawTicketTypes = Array.isArray(row["ticket_types"])
    ? (row["ticket_types"] as Array<Record<string, unknown>>)
    : [];
  const rawOrganizer = row["organizers"] as Record<string, unknown> | null;

  return {
    id: String(row["id"]),
    name: String(row["name"] ?? ""),
    slug: String(row["slug"] ?? ""),
    description: String(row["description"] ?? ""),
    category: String(row["category"] ?? ""),
    banner_url: (row["banner_url"] as string | null) ?? null,
    starts_at: toIsoString(row["starts_at"]),
    ends_at: toOptionalIsoString(row["ends_at"]),
    venue: String(row["venue"] ?? ""),
    address: String(row["address"] ?? ""),
    city: String(row["city"] ?? ""),
    latitude: (row["latitude"] as string | null) ?? null,
    longitude: (row["longitude"] as string | null) ?? null,
    status: String(row["status"] ?? "published"),
    is_featured: Boolean(row["is_featured"]),
    organizer_id: String(row["organizer_id"]),
    ticket_types: rawTicketTypes.map((tt) => ({
      id: String(tt["id"]),
      name: String(tt["name"] ?? ""),
      price_ngn: Number(tt["price_ngn"] ?? 0),
      total_quantity: Number(tt["total_quantity"] ?? 0),
      reserved_quantity: Number(tt["reserved_quantity"] ?? 0),
      sold_quantity: Number(tt["sold_quantity"] ?? 0),
      max_per_customer: Number(tt["max_per_customer"] ?? 5),
      sales_start_at: toOptionalIsoString(tt["sales_start_at"]),
      sales_end_at: toOptionalIsoString(tt["sales_end_at"]),
    })),
    organizers:
      rawOrganizer && rawOrganizer["business_name"]
        ? {
            business_name: String(rawOrganizer["business_name"]),
            contact_email: String(rawOrganizer["contact_email"] ?? ""),
            phone: (rawOrganizer["phone"] as string | null) ?? null,
            verification_status: String(rawOrganizer["verification_status"] ?? "pending"),
          }
        : null,
  };
}

export interface OrderWithDetails {
  id: string;
  amount_ngn: number;
  payment_status: string;
  transaction_reference: string;
  created_at: string;
  user_id: string;
  event_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    city: string;
    banner_url: string | null;
  };
  order_items: Array<{
    quantity: number;
    unit_price_ngn: number;
    ticket_types: {
      id: string;
      name: string;
    };
  }>;
}

export async function getOrderForCheckout(
  orderId: string,
  userId: string,
): Promise<OrderWithDetails | null> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT
      o.*,
      json_build_object(
        'id', e.id,
        'name', e.name,
        'slug', e.slug,
        'starts_at', e.starts_at,
        'ends_at', e.ends_at,
        'venue', e.venue,
        'city', e.city,
        'banner_url', e.banner_url,
        'category', e.category
      ) AS events,
      json_agg(
        json_build_object(
          'quantity', oi.quantity,
          'unit_price_ngn', oi.unit_price_ngn,
          'ticket_types', json_build_object('id', tt.id, 'name', tt.name)
        )
      ) FILTER (WHERE oi.id IS NOT NULL) AS order_items
    FROM orders o
    JOIN events e ON e.id = o.event_id
    LEFT JOIN order_items oi ON oi.order_id = o.id
    LEFT JOIN ticket_types tt ON tt.id = oi.ticket_type_id
    WHERE o.id = ${orderId} AND o.user_id = ${userId}
    GROUP BY o.id, e.id
  `);

  if (!result.rows[0]) return null;

  const row = result.rows[0] as Record<string, unknown>;
  const rawEvents = (row["events"] as Record<string, unknown>) ?? {};
  const rawOrderItems = Array.isArray(row["order_items"])
    ? (row["order_items"] as Array<Record<string, unknown>>)
    : [];

  return {
    id: String(row["id"]),
    amount_ngn: Number(row["amount_ngn"] ?? 0),
    payment_status: String(row["payment_status"] ?? "pending"),
    transaction_reference: String(row["transaction_reference"] ?? ""),
    created_at: toIsoString(row["created_at"]),
    user_id: String(row["user_id"]),
    event_id: String(row["event_id"]),
    events: {
      id: String(rawEvents["id"] ?? ""),
      name: String(rawEvents["name"] ?? ""),
      slug: String(rawEvents["slug"] ?? ""),
      starts_at: toIsoString(rawEvents["starts_at"]),
      ends_at: toOptionalIsoString(rawEvents["ends_at"]),
      venue: String(rawEvents["venue"] ?? ""),
      city: String(rawEvents["city"] ?? ""),
      banner_url: (rawEvents["banner_url"] as string | null) ?? null,
    },
    order_items: rawOrderItems.map((item) => {
      const tt = (item["ticket_types"] as Record<string, unknown>) ?? {};
      return {
        quantity: Number(item["quantity"] ?? 0),
        unit_price_ngn: Number(item["unit_price_ngn"] ?? 0),
        ticket_types: {
          id: String(tt["id"] ?? ""),
          name: String(tt["name"] ?? ""),
        },
      };
    }),
  };
}

export async function getOrderById(orderId: string): Promise<{
  id: string;
  amount_ngn: number;
  transaction_reference: string;
  payment_status: string;
  user_id: string;
  event_id: string;
} | null> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT id, amount_ngn, transaction_reference, payment_status, user_id, event_id
    FROM orders
    WHERE id = ${orderId}
  `);

  if (!result.rows[0]) return null;

  const row = result.rows[0] as Record<string, unknown>;
  return {
    id: row["id"] as string,
    amount_ngn: row["amount_ngn"] as number,
    transaction_reference: row["transaction_reference"] as string,
    payment_status: row["payment_status"] as string,
    user_id: row["user_id"] as string,
    event_id: row["event_id"] as string,
  };
}

export async function initializePaystackPayment(
  orderId: string,
  email: string,
  origin: string,
  paystackSecret: string,
): Promise<{ authorizationUrl: string }> {
  const order = await getOrderById(orderId);
  if (!order) throw new Error("Order not found");

  const callbackUrl = `${origin}/checkout/${orderId}/verify`;
  const idempotencyKey = order.transaction_reference;

  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${paystackSecret}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      email,
      amount: order.amount_ngn * 100,
      reference: order.transaction_reference,
      callback_url: callbackUrl,
      metadata: { orderId },
      channels: ["card", "bank", "ussd", "qr", "mobile_money", "bank_transfer"],
    }),
  });

  const result = await response.json();

  if (!result.status) {
    throw new Error(result.message || "Failed to initialize payment");
  }

  return { authorizationUrl: result.data.authorization_url };
}

export interface OrganizerEvent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  banner_url: string | null;
  starts_at: string;
  ends_at: string | null;
  venue: string;
  address: string;
  city: string;
  status: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  ticket_types: Array<{
    id: string;
    name: string;
    price_ngn: number;
    total_quantity: number;
    max_per_customer: number;
    sales_start_at: string | null;
    sales_end_at: string | null;
  }>;
  _count: {
    tickets: number;
    orders: number;
  };
  revenue: number;
}

export async function getOrganizerEvents(userId: string): Promise<OrganizerEvent[]> {
  if (!db) throw new Error("Database not configured");

  const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (!organizerResult.rows[0]) return [];

  const organizerId = organizerResult.rows[0]["id"] as string;

  const result = await db.execute(sql`
    SELECT
      e.*,
      json_agg(
        json_build_object(
          'id', tt.id,
          'name', tt.name,
          'price_ngn', tt.price_ngn,
          'total_quantity', tt.total_quantity,
          'max_per_customer', tt.max_per_customer,
          'sales_start_at', tt.sales_start_at,
          'sales_end_at', tt.sales_end_at
        )
      ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types,
      json_agg(
        json_build_object(
          'id', t.id
        )
      ) FILTER (WHERE t.id IS NOT NULL) AS tickets,
      json_agg(
        json_build_object(
          'payment_status', o.payment_status,
          'amount_ngn', o.amount_ngn
        )
      ) FILTER (WHERE o.id IS NOT NULL) AS orders
    FROM events e
    LEFT JOIN ticket_types tt ON tt.event_id = e.id
    LEFT JOIN tickets t ON t.event_id = e.id
    LEFT JOIN orders o ON o.event_id = e.id
    WHERE e.organizer_id = ${organizerId}
    GROUP BY e.id
    ORDER BY e.updated_at DESC
  `);

  return (result.rows as Array<Record<string, unknown>>).map((e) => {
    const rawTicketTypes = Array.isArray(e["ticket_types"])
      ? (e["ticket_types"] as Array<Record<string, unknown>>)
      : [];
    const rawTickets = Array.isArray(e["tickets"]) ? (e["tickets"] as unknown[]) : [];
    const rawOrders = Array.isArray(e["orders"])
      ? (e["orders"] as Array<Record<string, unknown>>)
      : [];

    return {
      id: String(e["id"]),
      name: String(e["name"] ?? ""),
      slug: String(e["slug"] ?? ""),
      description: String(e["description"] ?? ""),
      category: String(e["category"] ?? ""),
      banner_url: (e["banner_url"] as string | null) ?? null,
      starts_at: toIsoString(e["starts_at"]),
      ends_at: toOptionalIsoString(e["ends_at"]),
      venue: String(e["venue"] ?? ""),
      address: String(e["address"] ?? ""),
      city: String(e["city"] ?? ""),
      status: String(e["status"] ?? "draft"),
      is_featured: Boolean(e["is_featured"]),
      created_at: toIsoString(e["created_at"] ?? e["updated_at"]),
      updated_at: toIsoString(e["updated_at"]),
      ticket_types: rawTicketTypes.map((tt) => ({
        id: String(tt["id"]),
        name: String(tt["name"] ?? ""),
        price_ngn: Number(tt["price_ngn"] ?? 0),
        total_quantity: Number(tt["total_quantity"] ?? 0),
        max_per_customer: Number(tt["max_per_customer"] ?? 5),
        sales_start_at: toOptionalIsoString(tt["sales_start_at"]),
        sales_end_at: toOptionalIsoString(tt["sales_end_at"]),
      })),
      _count: {
        tickets: rawTickets.length,
        orders: rawOrders.length,
      },
      revenue: rawOrders
        .filter((o) => o["payment_status"] === "paid")
        .reduce((sum, o) => sum + Number(o["amount_ngn"] ?? 0), 0),
    };
  });
}

export async function getOrganizerStats(userId: string): Promise<{
  totalEvents: number;
  publishedEvents: number;
  totalTickets: number;
  totalRevenue: number;
}> {
  if (!db) throw new Error("Database not configured");

  const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (!organizerResult.rows[0]) {
    return { totalEvents: 0, publishedEvents: 0, totalTickets: 0, totalRevenue: 0 };
  }

  const organizerId = organizerResult.rows[0]["id"] as string;

  const result = await db.execute(sql`
    SELECT
      e.id,
      e.status,
      json_agg(json_build_object('id', t.id)) FILTER (WHERE t.id IS NOT NULL) AS tickets,
      json_agg(json_build_object('amount_ngn', o.amount_ngn, 'payment_status', o.payment_status)) FILTER (WHERE o.id IS NOT NULL) AS orders
    FROM events e
    LEFT JOIN tickets t ON t.event_id = e.id
    LEFT JOIN orders o ON o.event_id = e.id
    WHERE e.organizer_id = ${organizerId}
    GROUP BY e.id
  `);

  const events = result.rows as Array<{
    id: string;
    status: string;
    tickets?: unknown[];
    orders?: Array<{ payment_status: string; amount_ngn: number }>;
  }>;

  const totalEvents = events.length;
  const publishedEvents = events.filter((e) => e.status === "published").length;
  const totalTickets = events.reduce((sum, e) => sum + (e.tickets?.length ?? 0), 0);
  const totalRevenue = events.reduce(
    (sum, e) =>
      sum +
      (e.orders?.filter((o) => o.payment_status === "paid").reduce((s, o) => s + o.amount_ngn, 0) ??
        0),
    0,
  );

  return { totalEvents, publishedEvents, totalTickets, totalRevenue };
}

export async function createEvent(
  userId: string,
  data: {
    name: string;
    description: string;
    category: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    address: string;
    city: string;
    banner_url?: string | null;
    latitude?: string | null;
    longitude?: string | null;
  },
): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  // Check if user has organizer record
  const organizerResult = await db.execute(sql`
    SELECT id, user_id FROM organizers WHERE user_id = ${userId}
  `);

  let organizerId: string;
  let needsOrganizerCreation = false;

  if (!organizerResult.rows[0]) {
    // User doesn't have an organizer record - auto-create one
    needsOrganizerCreation = true;

    // Resolve Better Auth user ID to profile ID via user_profile_map
    const profileMapped = await db.execute(sql`
      SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
    `);

    let profileId: string;
    if (profileMapped.rows[0]) {
      profileId = profileMapped.rows[0]["profile_id"] as string;
    } else {
      // Create profile and user_profile_map if not exists
      const newProfile = await db.execute(sql`
        INSERT INTO profiles (id, full_name, updated_at)
        VALUES (gen_random_uuid(), '', NOW())
        RETURNING id
      `);
      profileId = newProfile.rows[0]["id"] as string;
      await db.execute(sql`
        INSERT INTO user_profile_map (user_id, profile_id, created_at)
        VALUES (${userId}, ${profileId}::uuid, NOW())
        ON CONFLICT (user_id) DO NOTHING
      `);
    }

    // Create organizer record with pending verification
    const organizerCreateResult = await db.execute(sql`
      INSERT INTO organizers (user_id, business_name, contact_email, phone, verification_status)
      VALUES (${profileId}::uuid, '', '', '', 'pending')
      RETURNING id
    `);
    organizerId = organizerCreateResult.rows[0]["id"] as string;

    // Assign organizer role
    await db.execute(sql`
      INSERT INTO user_roles (user_id, role)
      VALUES (${profileId}::uuid, 'organizer')
      ON CONFLICT (user_id, role) DO NOTHING
    `);
  } else {
    organizerId = organizerResult.rows[0]["id"] as string;
  }

  const slug =
    data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Date.now().toString(36);

  const endsAtValue = data.ends_at && data.ends_at.trim() !== "" ? data.ends_at : null;
  const bannerUrlValue = data.banner_url && data.banner_url.trim() !== "" ? data.banner_url : null;
  const latitudeValue = data.latitude && data.latitude.trim() !== "" ? data.latitude : null;
  const longitudeValue = data.longitude && data.longitude.trim() !== "" ? data.longitude : null;

  const result = await db.execute(sql`
    INSERT INTO events (organizer_id, name, slug, description, category, starts_at, ends_at, venue, address, city, status, banner_url, latitude, longitude)
    VALUES (${organizerId}, ${data.name}, ${slug}, ${data.description}, ${data.category}, ${data.starts_at}, ${endsAtValue}, ${data.venue}, ${data.address}, ${data.city}, 'draft', ${bannerUrlValue}, ${latitudeValue}, ${longitudeValue})
    RETURNING id
  `);

  if (!result.rows[0]) return null;
  return { id: result.rows[0]["id"] as string };
}

export async function updateEvent(
  userId: string,
  eventId: string,
  updates: Record<string, unknown>,
): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);

  if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  const setFragments: ReturnType<typeof sql>[] = [];

  if (typeof updates["name"] === "string") setFragments.push(sql`name = ${updates["name"]}`);
  if (typeof updates["description"] === "string")
    setFragments.push(sql`description = ${updates["description"]}`);
  if (typeof updates["category"] === "string")
    setFragments.push(sql`category = ${updates["category"]}`);
  if (typeof updates["starts_at"] === "string" && updates["starts_at"].length > 0) {
    setFragments.push(sql`starts_at = ${updates["starts_at"]}`);
  }
  if ("ends_at" in updates) {
    const endsAt =
      typeof updates["ends_at"] === "string" && updates["ends_at"].trim() !== ""
        ? updates["ends_at"]
        : null;
    setFragments.push(sql`ends_at = ${endsAt}`);
  }
  if (typeof updates["venue"] === "string") setFragments.push(sql`venue = ${updates["venue"]}`);
  if (typeof updates["address"] === "string")
    setFragments.push(sql`address = ${updates["address"]}`);
  if (typeof updates["city"] === "string") setFragments.push(sql`city = ${updates["city"]}`);
  if ("banner_url" in updates) {
    const bannerUrl =
      typeof updates["banner_url"] === "string" && updates["banner_url"].trim() !== ""
        ? updates["banner_url"]
        : null;
    setFragments.push(sql`banner_url = ${bannerUrl}`);
  }
  if ("latitude" in updates) {
    const latitude =
      typeof updates["latitude"] === "string" && updates["latitude"].trim() !== ""
        ? updates["latitude"]
        : null;
    setFragments.push(sql`latitude = ${latitude}`);
  }
  if ("longitude" in updates) {
    const longitude =
      typeof updates["longitude"] === "string" && updates["longitude"].trim() !== ""
        ? updates["longitude"]
        : null;
    setFragments.push(sql`longitude = ${longitude}`);
  }

  if (setFragments.length === 0) {
    return { id: eventId };
  }

  const setClause = sql.join(setFragments, sql`, `);

  const result = await db.execute(sql`
    UPDATE events SET ${setClause}, updated_at = NOW()
    WHERE id = ${eventId}
    RETURNING id
  `);

  if (!result.rows[0]) return null;
  return { id: result.rows[0]["id"] as string };
}

export async function deleteEvent(userId: string, eventId: string): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);

  if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  await db.execute(sql`DELETE FROM events WHERE id = ${eventId}`);
  return true;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
  roles: string[];
  organizers: { verification_status: string } | null;
}

export async function getAdminUsers(search: {
  q?: string;
  role?: string;
  page?: string;
  limit?: string;
}): Promise<{ users: AdminUser[]; totalCount: number; page: number; totalPages: number }> {
  if (!db) throw new Error("Database not configured");

  const { q, role, page = "1", limit = "20" } = search;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 20);
  const offset = (pageNum - 1) * limitNum;

  const conditions: ReturnType<typeof sql>[] = [];

  if (q) {
    const pattern = `%${q}%`;
    conditions.push(sql`(p.full_name ILIKE ${pattern} OR COALESCE(u.email, '') ILIKE ${pattern})`);
  }

  if (role) {
    conditions.push(
      sql`EXISTS (SELECT 1 FROM user_roles ur2 WHERE ur2.user_id = p.id AND ur2.role = ${role}::app_role)`,
    );
  }

  const whereClause =
    conditions.length > 0 ? sql`WHERE ${sql.join(conditions, sql` AND `)}` : sql``;

  const countResult = await db.execute(sql`
    SELECT COUNT(*)
    FROM profiles p
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    ${whereClause}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const usersResult = await db.execute(sql`
    SELECT
      p.id,
      COALESCE(u.email, '') AS email,
      p.full_name,
      COALESCE(u.created_at, p.updated_at) AS created_at,
      json_agg(json_build_object('role', ur.role)) FILTER (WHERE ur.id IS NOT NULL) AS user_roles,
      CASE
        WHEN o.id IS NOT NULL THEN json_build_object('verification_status', o.verification_status)
        ELSE NULL
      END AS organizers
    FROM profiles p
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    LEFT JOIN user_roles ur ON ur.user_id = p.id
    LEFT JOIN organizers o ON o.user_id = p.id
    ${whereClause}
    GROUP BY p.id, u.email, p.full_name, u.created_at, p.updated_at, o.id, o.verification_status
    ORDER BY COALESCE(u.created_at, p.updated_at) DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const users = (usersResult.rows as Array<Record<string, unknown>>).map((u) => {
    const rawRoles = Array.isArray(u["user_roles"])
      ? (u["user_roles"] as Array<{ role: string }>)
      : [];
    const org = u["organizers"] as { verification_status: string } | null;
    return {
      id: String(u["id"]),
      email: String(u["email"] ?? ""),
      full_name: String(u["full_name"] ?? ""),
      created_at: toIsoString(u["created_at"]),
      roles: rawRoles.map((r) => r.role),
      organizers: org && org.verification_status ? org : null,
    };
  });

  return {
    users,
    totalCount,
    page: pageNum,
    totalPages: Math.ceil(totalCount / limitNum),
  };
}

export interface AdminEvent {
  id: string;
  name: string;
  slug: string;
  category: string;
  status: string;
  starts_at: string;
  city: string;
  organizer_id: string;
  created_at: string;
  organizers: { business_name: string; user_id: string } | null;
  profiles: { full_name: string; email: string } | null;
}

export async function getAdminEvents(search: {
  q?: string;
  status?: string;
  page?: string;
  limit?: string;
}): Promise<{ events: AdminEvent[]; totalCount: number; page: number; totalPages: number }> {
  if (!db) throw new Error("Database not configured");

  const { q, status, page = "1", limit = "20" } = search;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 20);
  const offset = (pageNum - 1) * limitNum;

  const conditions: ReturnType<typeof sql>[] = [];

  if (q) {
    const pattern = `%${q}%`;
    conditions.push(sql`(e.name ILIKE ${pattern} OR e.description ILIKE ${pattern})`);
  }

  if (status) {
    conditions.push(sql`e.status = ${status}::event_status`);
  }

  const whereClause =
    conditions.length > 0 ? sql`WHERE ${sql.join(conditions, sql` AND `)}` : sql``;

  const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM events e ${whereClause}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const eventsResult = await db.execute(sql`
    SELECT
      e.id,
      e.name,
      e.slug,
      e.category,
      e.status,
      e.starts_at,
      e.city,
      e.organizer_id,
      e.updated_at,
      CASE
        WHEN o.id IS NOT NULL THEN json_build_object('business_name', o.business_name, 'user_id', o.user_id)
        ELSE NULL
      END AS organizers,
      CASE
        WHEN p.id IS NOT NULL THEN json_build_object('full_name', p.full_name, 'email', COALESCE(u.email, ''))
        ELSE NULL
      END AS profiles
    FROM events e
    LEFT JOIN organizers o ON o.id = e.organizer_id
    LEFT JOIN profiles p ON p.id = o.user_id
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    ${whereClause}
    ORDER BY e.updated_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const events = (eventsResult.rows as Array<Record<string, unknown>>).map((e) => ({
    id: String(e["id"]),
    name: String(e["name"] ?? ""),
    slug: String(e["slug"] ?? ""),
    category: String(e["category"] ?? ""),
    status: String(e["status"] ?? "pending"),
    starts_at: toIsoString(e["starts_at"]),
    city: String(e["city"] ?? ""),
    organizer_id: String(e["organizer_id"] ?? ""),
    created_at: toIsoString(e["created_at"] ?? e["updated_at"]),
    organizers: (e["organizers"] as AdminEvent["organizers"]) ?? null,
    profiles: (e["profiles"] as AdminEvent["profiles"]) ?? null,
  }));

  return {
    events,
    totalCount,
    page: pageNum,
    totalPages: Math.ceil(totalCount / limitNum),
  };
}

export interface AdminOrder {
  id: string;
  amount_ngn: number;
  payment_status: string;
  transaction_reference: string;
  created_at: string;
  events: { name: string } | null;
  profiles: { full_name: string; email: string } | null;
}

export async function getAdminOrders(search: {
  status?: string;
  page?: string;
  limit?: string;
}): Promise<{ orders: AdminOrder[]; totalCount: number; page: number; totalPages: number }> {
  if (!db) throw new Error("Database not configured");

  const { status, page = "1", limit = "20" } = search;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 20);
  const offset = (pageNum - 1) * limitNum;

  const whereClause = status ? sql`WHERE o.payment_status = ${status}::payment_status` : sql``;

  const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM orders o ${whereClause}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const ordersResult = await db.execute(sql`
    SELECT
      o.id,
      o.amount_ngn,
      o.payment_status,
      o.transaction_reference,
      o.created_at,
      CASE WHEN e.id IS NOT NULL THEN json_build_object('name', e.name) ELSE NULL END AS events,
      CASE WHEN p.id IS NOT NULL THEN json_build_object('full_name', p.full_name, 'email', COALESCE(u.email, '')) ELSE NULL END AS profiles
    FROM orders o
    LEFT JOIN events e ON e.id = o.event_id
    LEFT JOIN profiles p ON p.id = o.user_id
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    ${whereClause}
    ORDER BY o.created_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const orders = (ordersResult.rows as Array<Record<string, unknown>>).map((o) => ({
    id: String(o["id"]),
    amount_ngn: Number(o["amount_ngn"] ?? 0),
    payment_status: String(o["payment_status"] ?? "pending"),
    transaction_reference: String(o["transaction_reference"] ?? ""),
    created_at: toIsoString(o["created_at"]),
    events: (o["events"] as AdminOrder["events"]) ?? null,
    profiles: (o["profiles"] as AdminOrder["profiles"]) ?? null,
  }));

  return {
    orders,
    totalCount,
    page: pageNum,
    totalPages: Math.ceil(totalCount / limitNum),
  };
}

export async function updateUserRole(
  userId: string,
  role: string,
  action: "add" | "remove",
): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  if (action === "add") {
    await db.execute(sql`
      INSERT INTO user_roles (user_id, role)
      VALUES (${userId}, ${role}::app_role)
      ON CONFLICT (user_id, role) DO NOTHING
    `);
  } else {
    await db.execute(sql`
      DELETE FROM user_roles WHERE user_id = ${userId} AND role = ${role}::app_role
    `);
  }
  return true;
}

export async function updateEventStatus(eventId: string, status: string): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  await db.execute(sql`
    UPDATE events SET status = ${status}::event_status, updated_at = NOW() WHERE id = ${eventId}
  `);
  return true;
}

export interface TicketWithEvent {
  id: string;
  ticket_number: string;
  status: string;
  created_at: string;
  event_id: string;
  ticket_type_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    city: string;
    banner_url: string | null;
    category: string;
  };
  ticket_types: {
    name: string;
    price_ngn: number;
  };
}

export async function getUserTickets(userId: string): Promise<TicketWithEvent[]> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT
      t.*,
      json_build_object(
        'id', e.id,
        'name', e.name,
        'slug', e.slug,
        'starts_at', e.starts_at,
        'ends_at', e.ends_at,
        'venue', e.venue,
        'city', e.city,
        'banner_url', e.banner_url,
        'category', e.category
      ) AS events,
      json_build_object('name', tt.name, 'price_ngn', tt.price_ngn) AS ticket_types
    FROM tickets t
    JOIN events e ON e.id = t.event_id
    JOIN ticket_types tt ON tt.id = t.ticket_type_id
    WHERE t.user_id = ${userId}::uuid
    ORDER BY t.created_at DESC
  `);

  return (result.rows as Array<Record<string, unknown>>).map((t) => {
    const ev = (t["events"] as Record<string, unknown>) ?? {};
    const tt = (t["ticket_types"] as Record<string, unknown>) ?? {};
    return {
      id: String(t["id"]),
      ticket_number: String(t["ticket_number"] ?? t["qr_code"] ?? ""),
      status: String(t["status"] ?? "valid"),
      created_at: toIsoString(t["created_at"]),
      event_id: String(t["event_id"]),
      ticket_type_id: String(t["ticket_type_id"]),
      events: {
        id: String(ev["id"] ?? ""),
        name: String(ev["name"] ?? ""),
        slug: String(ev["slug"] ?? ""),
        starts_at: toIsoString(ev["starts_at"]),
        ends_at: toOptionalIsoString(ev["ends_at"]),
        venue: String(ev["venue"] ?? ""),
        city: String(ev["city"] ?? ""),
        banner_url: (ev["banner_url"] as string | null) ?? null,
        category: String(ev["category"] ?? ""),
      },
      ticket_types: {
        name: String(tt["name"] ?? ""),
        price_ngn: Number(tt["price_ngn"] ?? 0),
      },
    };
  });
}

export interface OrderWithItems {
  id: string;
  amount_ngn: number;
  payment_status: string;
  created_at: string;
  transaction_reference: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    venue: string;
    city: string;
  };
  order_items: Array<{
    quantity: number;
    unit_price_ngn: number;
    ticket_types: {
      name: string;
    };
  }>;
}

export async function getUserOrders(userId: string): Promise<OrderWithItems[]> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT
      o.*,
      json_build_object(
        'id', e.id,
        'name', e.name,
        'slug', e.slug,
        'starts_at', e.starts_at,
        'venue', e.venue,
        'city', e.city
      ) AS events,
      json_agg(
        json_build_object(
          'quantity', oi.quantity,
          'unit_price_ngn', oi.unit_price_ngn,
          'ticket_types', json_build_object('name', tt.name)
        )
      ) FILTER (WHERE oi.id IS NOT NULL) AS order_items
    FROM orders o
    JOIN events e ON e.id = o.event_id
    LEFT JOIN order_items oi ON oi.order_id = o.id
    LEFT JOIN ticket_types tt ON tt.id = oi.ticket_type_id
    WHERE o.user_id = ${userId}
    GROUP BY o.id, e.id
    ORDER BY o.created_at DESC
  `);

  return (result.rows as Array<Record<string, unknown>>).map((o) => {
    const ev = (o["events"] as Record<string, unknown>) ?? {};
    const rawItems = Array.isArray(o["order_items"])
      ? (o["order_items"] as Array<Record<string, unknown>>)
      : [];
    return {
      id: String(o["id"]),
      amount_ngn: Number(o["amount_ngn"] ?? 0),
      payment_status: String(o["payment_status"] ?? "pending"),
      created_at: toIsoString(o["created_at"]),
      transaction_reference: String(o["transaction_reference"] ?? ""),
      events: {
        id: String(ev["id"] ?? ""),
        name: String(ev["name"] ?? ""),
        slug: String(ev["slug"] ?? ""),
        starts_at: toIsoString(ev["starts_at"]),
        venue: String(ev["venue"] ?? ""),
        city: String(ev["city"] ?? ""),
      },
      order_items: rawItems.map((item) => {
        const tt = (item["ticket_types"] as Record<string, unknown>) ?? {};
        return {
          quantity: Number(item["quantity"] ?? 0),
          unit_price_ngn: Number(item["unit_price_ngn"] ?? 0),
          ticket_types: {
            name: String(tt["name"] ?? ""),
          },
        };
      }),
    };
  });
}

export async function getUserProfile(userId: string): Promise<{
  id: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  updated_at: string;
  email: string;
} | null> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT p.id, p.full_name, p.phone, p.avatar_url, p.updated_at, COALESCE(u.email, '') AS email
    FROM profiles p
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    WHERE p.id = ${userId}::uuid
  `);

  if (!result.rows[0]) return null;

  const row = result.rows[0] as Record<string, unknown>;
  return {
    id: String(row["id"]),
    full_name: String(row["full_name"] ?? ""),
    phone: (row["phone"] as string | null) ?? null,
    avatar_url: (row["avatar_url"] as string | null) ?? null,
    updated_at: toIsoString(row["updated_at"]),
    email: String(row["email"] ?? ""),
  };
}

export async function updateUserProfileName(
  profileId: string,
  fullName: string,
): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: "Database not configured" };

  try {
    await db.execute(sql`
      UPDATE profiles
      SET full_name = ${fullName},
          updated_at = NOW()
      WHERE id = ${profileId}::uuid
    `);
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update profile name" };
  }
}

export async function getOrganizerEventsForCheckin(
  userId: string,
): Promise<Array<{ id: string; name: string; status: string }>> {
  if (!db) throw new Error("Database not configured");

  const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (!organizerResult.rows[0]) throw new Error("Not an organizer");

  const organizerId = organizerResult.rows[0]["id"] as string;

  const result = await db.execute(sql`
    SELECT id, name, status
    FROM events
    WHERE organizer_id = ${organizerId}
    AND status IN ('published', 'cancelled')
    ORDER BY starts_at ASC
  `);

  return (result.rows as Array<{ id: string; name: string; status: string }>).map((e) => ({
    id: e.id,
    name: e.name,
    status: e.status,
  }));
}

export interface TicketWithDetails {
  id: string;
  ticket_number: string;
  status: string;
  created_at: string;
  event_id: string;
  ticket_type_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    city: string;
    banner_url: string | null;
    category: string;
  };
  ticket_types: {
    name: string;
    price_ngn: number;
  };
}

export async function getTicketDetails(
  ticketId: string,
  userId: string,
): Promise<TicketWithDetails | null> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT user_id FROM tickets WHERE id = ${ticketId}
  `);

  if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) {
    return null;
  }

  const result = await db.execute(sql`
    SELECT
      t.*,
      json_build_object(
        'id', e.id,
        'name', e.name,
        'slug', e.slug,
        'starts_at', e.starts_at,
        'ends_at', e.ends_at,
        'venue', e.venue,
        'city', e.city,
        'banner_url', e.banner_url,
        'category', e.category
      ) AS events,
      json_build_object('name', tt.name, 'price_ngn', tt.price_ngn) AS ticket_types
    FROM tickets t
    JOIN events e ON e.id = t.event_id
    JOIN ticket_types tt ON tt.id = t.ticket_type_id
    WHERE t.id = ${ticketId}::uuid
  `);

  if (!result.rows[0]) return null;
  const row = result.rows[0] as Record<string, unknown>;
  const ev = (row["events"] as Record<string, unknown>) ?? {};
  const tt = (row["ticket_types"] as Record<string, unknown>) ?? {};
  return {
    id: String(row["id"]),
    ticket_number: String(row["ticket_number"] ?? row["qr_code"] ?? ""),
    status: String(row["status"] ?? "valid"),
    created_at: toIsoString(row["created_at"]),
    event_id: String(row["event_id"]),
    ticket_type_id: String(row["ticket_type_id"]),
    events: {
      id: String(ev["id"] ?? ""),
      name: String(ev["name"] ?? ""),
      slug: String(ev["slug"] ?? ""),
      starts_at: toIsoString(ev["starts_at"]),
      ends_at: toOptionalIsoString(ev["ends_at"]),
      venue: String(ev["venue"] ?? ""),
      city: String(ev["city"] ?? ""),
      banner_url: (ev["banner_url"] as string | null) ?? null,
      category: String(ev["category"] ?? ""),
    },
    ticket_types: {
      name: String(tt["name"] ?? ""),
      price_ngn: Number(tt["price_ngn"] ?? 0),
    },
  };
}

export interface TicketTypeData {
  id: string;
  name: string;
  price_ngn: number;
  total_quantity: number;
  max_per_customer: number;
  sales_start_at: string | null;
  sales_end_at: string | null;
  reserved_quantity: number;
  sold_quantity: number;
}

export async function getTicketTypesForEvent(
  eventId: string,
  userId: string,
): Promise<TicketTypeData[]> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);

  if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  const result = await db.execute(sql`
    SELECT id, name, price_ngn, total_quantity, max_per_customer, sales_start_at, sales_end_at, reserved_quantity, sold_quantity
    FROM ticket_types
    WHERE event_id = ${eventId}
    ORDER BY price_ngn ASC
  `);

  return (result.rows as Array<Record<string, unknown>>).map((tt) => ({
    id: String(tt["id"]),
    name: String(tt["name"] ?? ""),
    price_ngn: Number(tt["price_ngn"] ?? 0),
    total_quantity: Number(tt["total_quantity"] ?? 0),
    max_per_customer: Number(tt["max_per_customer"] ?? 5),
    sales_start_at: toOptionalIsoString(tt["sales_start_at"]),
    sales_end_at: toOptionalIsoString(tt["sales_end_at"]),
    reserved_quantity: Number(tt["reserved_quantity"] ?? 0),
    sold_quantity: Number(tt["sold_quantity"] ?? 0),
  }));
}

export async function createTicketType(
  userId: string,
  eventId: string,
  data: {
    name: string;
    price_ngn: number;
    total_quantity: number;
    max_per_customer: number;
    sales_start_at: string | null;
    sales_end_at: string | null;
  },
): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);

  if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  const eventStatus = await db.execute(sql`SELECT status FROM events WHERE id = ${eventId}`);
  if (
    !eventStatus.rows[0] ||
    !["draft", "pending", "cancelled"].includes(eventStatus.rows[0]["status"] as string)
  ) {
    throw new Error("Cannot add ticket types to published events");
  }

  const endsAtValue =
    data.sales_end_at && data.sales_end_at.trim() !== "" ? data.sales_end_at : null;
  const startsAtValue =
    data.sales_start_at && data.sales_start_at.trim() !== "" ? data.sales_start_at : null;

  const result = await db.execute(sql`
    INSERT INTO ticket_types (event_id, name, price_ngn, total_quantity, max_per_customer, sales_start_at, sales_end_at)
    VALUES (${eventId}, ${data.name}, ${data.price_ngn}, ${data.total_quantity}, ${data.max_per_customer}, ${startsAtValue}, ${endsAtValue})
    RETURNING id
  `);

  if (!result.rows[0]) return null;
  return { id: result.rows[0]["id"] as string };
}

export async function updateTicketType(
  userId: string,
  ticketTypeId: string,
  updates: {
    name?: string;
    price_ngn?: number;
    total_quantity?: number;
    max_per_customer?: number;
    sales_start_at?: string | null;
    sales_end_at?: string | null;
  },
): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id, tt.sold_quantity, tt.reserved_quantity FROM ticket_types tt
    JOIN events e ON e.id = tt.event_id
    JOIN organizers o ON o.id = e.organizer_id
    WHERE tt.id = ${ticketTypeId}
  `);

  const ticketType = ownershipResult.rows[0];
  if (!ticketType || ticketType["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  const eventStatus = await db.execute(sql`
    SELECT e.status FROM ticket_types tt
    JOIN events e ON e.id = tt.event_id
    WHERE tt.id = ${ticketTypeId}
  `);
  if (
    !eventStatus.rows[0] ||
    !["draft", "pending", "cancelled"].includes(eventStatus.rows[0]["status"] as string)
  ) {
    throw new Error("Cannot update ticket types for published events");
  }

  if (typeof updates.total_quantity === "number") {
    const committedQuantity =
      Number(ticketType["sold_quantity"] ?? 0) + Number(ticketType["reserved_quantity"] ?? 0);
    if (updates.total_quantity < committedQuantity) {
      throw new Error("Total quantity cannot be lower than sold and reserved tickets");
    }
  }

  const setFragments: ReturnType<typeof sql>[] = [];

  if (typeof updates["name"] === "string") setFragments.push(sql`name = ${updates["name"]}`);
  if (typeof updates["price_ngn"] === "number")
    setFragments.push(sql`price_ngn = ${updates["price_ngn"]}`);
  if (typeof updates["total_quantity"] === "number")
    setFragments.push(sql`total_quantity = ${updates["total_quantity"]}`);
  if (typeof updates["max_per_customer"] === "number")
    setFragments.push(sql`max_per_customer = ${updates["max_per_customer"]}`);
  if ("sales_start_at" in updates) {
    const val =
      typeof updates["sales_start_at"] === "string" && updates["sales_start_at"].trim() !== ""
        ? updates["sales_start_at"]
        : null;
    setFragments.push(sql`sales_start_at = ${val}`);
  }
  if ("sales_end_at" in updates) {
    const val =
      typeof updates["sales_end_at"] === "string" && updates["sales_end_at"].trim() !== ""
        ? updates["sales_end_at"]
        : null;
    setFragments.push(sql`sales_end_at = ${val}`);
  }

  if (setFragments.length === 0) {
    return { id: ticketTypeId };
  }

  const setClause = sql.join(setFragments, sql`, `);
  const capacityGuard =
    typeof updates.total_quantity === "number"
      ? sql`AND ${updates.total_quantity} >= COALESCE(reserved_quantity, 0) + COALESCE(sold_quantity, 0)`
      : sql``;

  const result = await db.execute(sql`
    UPDATE ticket_types SET ${setClause}, updated_at = NOW()
    WHERE id = ${ticketTypeId} ${capacityGuard}
    RETURNING id
  `);

  if (!result.rows[0]) {
    if (typeof updates.total_quantity === "number") {
      throw new Error("Total quantity cannot be lower than sold and reserved tickets");
    }
    return null;
  }
  return { id: result.rows[0]["id"] as string };
}

export async function deleteTicketType(userId: string, ticketTypeId: string): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  const ownershipResult = await db.execute(sql`
    SELECT o.user_id, tt.sold_quantity, tt.reserved_quantity FROM ticket_types tt
    JOIN events e ON e.id = tt.event_id
    JOIN organizers o ON o.id = e.organizer_id
    WHERE tt.id = ${ticketTypeId}
  `);

  const ticketType = ownershipResult.rows[0];
  if (!ticketType || ticketType["user_id"] !== userId) {
    throw new Error("Not organizer owner");
  }

  const eventStatus = await db.execute(sql`
    SELECT e.status FROM ticket_types tt
    JOIN events e ON e.id = tt.event_id
    WHERE tt.id = ${ticketTypeId}
  `);
  if (
    !eventStatus.rows[0] ||
    !["draft", "pending", "cancelled"].includes(eventStatus.rows[0]["status"] as string)
  ) {
    throw new Error("Cannot delete ticket types for published events");
  }

  if (
    Number(ticketType["sold_quantity"] ?? 0) > 0 ||
    Number(ticketType["reserved_quantity"] ?? 0) > 0
  ) {
    throw new Error("Cannot delete ticket type with sold or reserved tickets");
  }

  const result = await db.execute(sql`
    DELETE FROM ticket_types
    WHERE id = ${ticketTypeId}
      AND COALESCE(sold_quantity, 0) = 0
      AND COALESCE(reserved_quantity, 0) = 0
    RETURNING id
  `);
  if (!result.rows[0]) {
    throw new Error("Cannot delete ticket type with sold or reserved tickets");
  }

  return true;
}

export interface ApplyOrganizerData {
  business_name: string;
  contact_email: string;
  phone: string;
  description: string;
}

export async function applyOrganizer(
  userId: string,
  data: ApplyOrganizerData,
): Promise<{ id: string }> {
  if (!db) throw new Error("Database not configured");

  const existing = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (existing.rows[0]) {
    throw new Error("You already have an organizer application");
  }

  // Resolve Better Auth user ID to profile ID via user_profile_map
  const profileMapped = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
  `);

  let profileId: string;
  if (profileMapped.rows[0]) {
    profileId = profileMapped.rows[0]["profile_id"] as string;
  } else {
    // Create profile and user_profile_map if not exists
    const newProfile = await db.execute(sql`
      INSERT INTO profiles (id, full_name, updated_at)
      VALUES (gen_random_uuid(), '', NOW())
      RETURNING id
    `);
    profileId = newProfile.rows[0]["id"] as string;
    await db.execute(sql`
      INSERT INTO user_profile_map (user_id, profile_id, created_at)
      VALUES (${userId}, ${profileId}::uuid, NOW())
      ON CONFLICT (user_id) DO NOTHING
    `);
  }

  const organizerResult = await db.execute(sql`
    INSERT INTO organizers (user_id, business_name, contact_email, phone, verification_status)
    VALUES (${profileId}::uuid, ${data.business_name}, ${data.contact_email}, ${data.phone}, 'pending')
    RETURNING id
  `);

  if (!organizerResult.rows[0]) throw new Error("Failed to create organizer");

  await db.execute(sql`
    INSERT INTO user_roles (user_id, role)
    VALUES (${profileId}::uuid, 'organizer')
    ON CONFLICT (user_id, role) DO NOTHING
  `);

  return { id: organizerResult.rows[0]["id"] as string };
}

export async function getAdminStats(): Promise<{
  totalUsers: number;
  totalEvents: number;
  totalOrders: number;
  totalRevenue: number;
}> {
  if (!db) throw new Error("Database not configured");

  const [usersResult, eventsResult, ordersResult, revenueResult] = await Promise.all([
    db.execute(sql`SELECT COUNT(*) FROM profiles`),
    db.execute(sql`SELECT COUNT(*) FROM events`),
    db.execute(sql`SELECT COUNT(*) FROM orders`),
    db.execute(sql`SELECT SUM(amount_ngn) as total FROM orders WHERE payment_status = 'paid'`),
  ]);

  return {
    totalUsers: parseInt((usersResult.rows[0]?.["count"] as string) || "0", 10),
    totalEvents: parseInt((eventsResult.rows[0]?.["count"] as string) || "0", 10),
    totalOrders: parseInt((ordersResult.rows[0]?.["count"] as string) || "0", 10),
    totalRevenue: parseInt((revenueResult.rows[0]?.["total"] as string) || "0", 10),
  };
}

export async function createOrderWithInventory(
  userId: string,
  eventId: string,
  ticketTypeId: string,
  quantity: number,
  transactionReference: string,
): Promise<{
  success: boolean;
  order_id: string | undefined;
  message: string | undefined;
  amount_ngn: number | undefined;
}> {
  if (!db) throw new Error("Database not configured");

  // Map Better Auth user ID to profile ID (UUID)
  const profileResult = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${userId}
  `);

  if (!profileResult.rows[0]) {
    return {
      success: false,
      order_id: undefined,
      message: "User profile not found",
      amount_ngn: undefined,
    };
  }

  const profileId = profileResult.rows[0]["profile_id"] as string;

  const result = await db.execute(sql`
    SELECT * FROM create_order_with_inventory(${profileId}::uuid, ${eventId}::uuid, ${ticketTypeId}::uuid, ${quantity}, ${transactionReference})
  `);

  if (!result.rows[0]) {
    return {
      success: false,
      order_id: undefined,
      message: "Failed to create order",
      amount_ngn: undefined,
    };
  }

  const row = result.rows[0] as Record<string, unknown>;
  return {
    success: row["success"] as boolean,
    order_id: row["order_id"] as string | undefined,
    message: row["message"] as string | undefined,
    amount_ngn: row["amount_ngn"] as number | undefined,
  };
}

export async function processPaymentAtomic(
  orderId: string,
  providerReference: string,
  provider: string = "paystack",
): Promise<{
  success: boolean;
  message: string;
  tickets_issued: number;
}> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT * FROM process_payment_atomic(${orderId}, ${providerReference}, ${provider})
  `);

  if (!result.rows[0]) {
    return { success: false, message: "Payment processing failed", tickets_issued: 0 };
  }

  const row = result.rows[0] as Record<string, unknown>;
  return {
    success: row["success"] as boolean,
    message: row["message"] as string,
    tickets_issued: row["tickets_issued"] as number,
  };
}

export async function verifyTransactionWithPaystack(
  reference: string,
  secretKey: string,
): Promise<{
  success: boolean;
  data?: {
    id: number;
    reference: string;
    amount: number;
    status: string;
    gateway_response: string;
    paid_at: string;
    channel: string;
    currency: string;
    ip_address: string;
    metadata: { orderId: string; [key: string]: unknown };
    customer: { email: string };
  };
  error?: string;
}> {
  const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
    },
  });

  const result = await response.json();

  if (!result.status) {
    return { success: false, error: result.message || "Paystack verification failed" };
  }

  return { success: true, data: result.data };
}

export async function verifyPaystackSignature(
  payload: string,
  signature: string | null,
  secret: string,
): Promise<boolean> {
  if (!signature) return false;

  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const messageData = encoder.encode(payload);

  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );

  const signatureBuffer = await crypto.subtle.sign("HMAC", cryptoKey, messageData);
  const expectedSignature = Array.from(new Uint8Array(signatureBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  if (expectedSignature.length !== signature.length) return false;
  let result = 0;
  for (let i = 0; i < expectedSignature.length; i++) {
    result |= expectedSignature.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return result === 0;
}

export async function getProfileByUserId(betterAuthUserId: string): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${betterAuthUserId}
  `);

  if (!result.rows[0]) return null;
  return { id: result.rows[0]["profile_id"] as string };
}

export async function linkUserToProfile(
  betterAuthUserId: string,
  profileId: string,
): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  // Try to insert the mapping
  await db.execute(sql`
    INSERT INTO user_profile_map (user_id, profile_id, created_at)
    VALUES (${betterAuthUserId}, ${profileId}, now())
    ON CONFLICT DO NOTHING
  `);

  // Check if the mapping was created or already exists with the same profile
  const result = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${betterAuthUserId}
  `);

  if (!result.rows[0]) {
    // Check if profile_id is already mapped to a different user
    const profileCheck = await db.execute(sql`
      SELECT user_id FROM user_profile_map WHERE profile_id = ${profileId}
    `);
    if (profileCheck.rows[0] && profileCheck.rows[0]["user_id"] !== betterAuthUserId) {
      throw new Error("Profile is already mapped to a different user");
    }
    throw new Error("Failed to create user-profile mapping (user_id conflict)");
  }

  const existingProfileId = result.rows[0]["profile_id"] as string;
  if (existingProfileId !== profileId) {
    throw new Error("User is already mapped to a different profile");
  }

  return true;
}

export interface AdminTicket {
  id: string;
  ticket_number: string;
  status: string;
  created_at: string;
  checked_in_at: string | null;
  event_id: string;
  ticket_type_id: string;
  user_id: string;
  order_id: string;
  events: {
    id: string;
    name: string;
    slug: string;
    starts_at: string;
    ends_at: string | null;
    venue: string;
    city: string;
    banner_url: string | null;
    category: string;
  } | null;
  ticket_types: {
    id: string;
    name: string;
    price_ngn: number;
  } | null;
  profiles: {
    full_name: string;
    email: string;
  } | null;
  orders: {
    transaction_reference: string;
    amount_ngn: number;
    payment_status: string;
  } | null;
}

export async function getAdminTickets(search: {
  q?: string;
  status?: string;
  event_id?: string;
  page?: string;
  limit?: string;
}): Promise<{ tickets: AdminTicket[]; totalCount: number; page: number; totalPages: number }> {
  if (!db) throw new Error("Database not configured");

  const { q, status, event_id, page = "1", limit = "20" } = search;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 20);
  const offset = (pageNum - 1) * limitNum;

  const conditions: ReturnType<typeof sql>[] = [];

  if (q) {
    const pattern = `%${q}%`;
    conditions.push(
      sql`(t.qr_code ILIKE ${pattern} OR p.full_name ILIKE ${pattern} OR COALESCE(u.email, '') ILIKE ${pattern} OR e.name ILIKE ${pattern})`,
    );
  }

  if (status) {
    conditions.push(sql`t.status = ${status}::ticket_status`);
  }

  if (event_id) {
    conditions.push(sql`t.event_id = ${event_id}::uuid`);
  }

  const whereClause =
    conditions.length > 0 ? sql`WHERE ${sql.join(conditions, sql` AND `)}` : sql``;

  const countResult = await db.execute(sql`
    SELECT COUNT(*)
    FROM tickets t
    LEFT JOIN events e ON e.id = t.event_id
    LEFT JOIN ticket_types tt ON tt.id = t.ticket_type_id
    LEFT JOIN orders o ON o.id = t.order_id
    LEFT JOIN profiles p ON p.id = t.user_id
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    ${whereClause}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const ticketsResult = await db.execute(sql`
    SELECT
      t.id,
      t.qr_code AS ticket_number,
      t.status,
      t.created_at,
      t.checked_in_at,
      t.event_id,
      t.ticket_type_id,
      t.user_id,
      t.order_id,
      CASE
        WHEN e.id IS NOT NULL THEN json_build_object(
          'id', e.id,
          'name', e.name,
          'slug', e.slug,
          'starts_at', e.starts_at,
          'ends_at', e.ends_at,
          'venue', e.venue,
          'city', e.city,
          'banner_url', e.banner_url,
          'category', e.category
        )
        ELSE NULL
      END AS events,
      CASE
        WHEN tt.id IS NOT NULL THEN json_build_object(
          'id', tt.id,
          'name', tt.name,
          'price_ngn', tt.price_ngn
        )
        ELSE NULL
      END AS ticket_types,
      CASE
        WHEN p.id IS NOT NULL THEN json_build_object(
          'full_name', p.full_name,
          'email', COALESCE(u.email, '')
        )
        ELSE NULL
      END AS profiles,
      CASE
        WHEN o.id IS NOT NULL THEN json_build_object(
          'transaction_reference', o.transaction_reference,
          'amount_ngn', o.amount_ngn,
          'payment_status', o.payment_status
        )
        ELSE NULL
      END AS orders
    FROM tickets t
    LEFT JOIN events e ON e.id = t.event_id
    LEFT JOIN ticket_types tt ON tt.id = t.ticket_type_id
    LEFT JOIN orders o ON o.id = t.order_id
    LEFT JOIN profiles p ON p.id = t.user_id
    LEFT JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    ${whereClause}
    ORDER BY t.created_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const tickets = (ticketsResult.rows as Array<Record<string, unknown>>).map((t) => ({
    id: String(t["id"]),
    ticket_number: String(t["ticket_number"] ?? ""),
    status: String(t["status"] ?? "pending_payment"),
    created_at: toIsoString(t["created_at"]),
    checked_in_at: toOptionalIsoString(t["checked_in_at"]),
    event_id: String(t["event_id"]),
    ticket_type_id: String(t["ticket_type_id"]),
    user_id: String(t["user_id"]),
    order_id: String(t["order_id"]),
    events: (t["events"] as AdminTicket["events"]) ?? null,
    ticket_types: (t["ticket_types"] as AdminTicket["ticket_types"]) ?? null,
    profiles: (t["profiles"] as AdminTicket["profiles"]) ?? null,
    orders: (t["orders"] as AdminTicket["orders"]) ?? null,
  }));

  return {
    tickets,
    totalCount,
    page: pageNum,
    totalPages: Math.ceil(totalCount / limitNum),
  };
}

export interface AdminTicketStats {
  totalTickets: number;
  validTickets: number;
  usedTickets: number;
  cancelledTickets: number;
  pendingPaymentTickets: number;
  checkedInToday: number;
  revenueFromTickets: number;
}

export async function getAdminTicketStats(): Promise<AdminTicketStats> {
  if (!db) throw new Error("Database not configured");

  const [
    totalResult,
    validResult,
    usedResult,
    cancelledResult,
    pendingResult,
    checkedInTodayResult,
    revenueResult,
  ] = await Promise.all([
    db.execute(sql`SELECT COUNT(*) FROM tickets`),
    db.execute(sql`SELECT COUNT(*) FROM tickets WHERE status = 'valid'`),
    db.execute(sql`SELECT COUNT(*) FROM tickets WHERE status = 'used'`),
    db.execute(sql`SELECT COUNT(*) FROM tickets WHERE status = 'cancelled'`),
    db.execute(sql`SELECT COUNT(*) FROM tickets WHERE status = 'pending_payment'`),
    db.execute(
      sql`SELECT COUNT(*) FROM tickets WHERE checked_in_at >= CURRENT_DATE AND status = 'used'`,
    ),
    db.execute(sql`
      SELECT SUM(tt.price_ngn) as total
      FROM tickets t
      JOIN ticket_types tt ON tt.id = t.ticket_type_id
      JOIN orders o ON o.id = t.order_id
      WHERE o.payment_status = 'paid' AND t.status IN ('valid', 'used')
    `),
  ]);

  return {
    totalTickets: parseInt((totalResult.rows[0]?.["count"] as string) || "0", 10),
    validTickets: parseInt((validResult.rows[0]?.["count"] as string) || "0", 10),
    usedTickets: parseInt((usedResult.rows[0]?.["count"] as string) || "0", 10),
    cancelledTickets: parseInt((cancelledResult.rows[0]?.["count"] as string) || "0", 10),
    pendingPaymentTickets: parseInt((pendingResult.rows[0]?.["count"] as string) || "0", 10),
    checkedInToday: parseInt((checkedInTodayResult.rows[0]?.["count"] as string) || "0", 10),
    revenueFromTickets: parseInt((revenueResult.rows[0]?.["total"] as string) || "0", 10),
  };
}

export async function getUserProfileByAuthId(authUserId: string): Promise<{
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  email: string;
} | null> {
  if (!db) throw new Error("Database not configured");

  const profileResult = await db.execute(sql`
    SELECT p.full_name, p.phone, p.avatar_url, u.email
    FROM profiles p
    JOIN user_profile_map upm ON upm.profile_id = p.id
    LEFT JOIN "user" u ON u.id = upm.user_id
    WHERE upm.user_id = ${authUserId}
  `);

  if (profileResult.rows.length === 0) return null;

  const profile = profileResult.rows[0] as Record<string, unknown>;
  return {
    full_name: profile["full_name"] as string,
    phone: profile["phone"] as string | null,
    avatar_url: profile["avatar_url"] as string | null,
    email: profile["email"] as string,
  };
}

export async function getUserRolesByAuthId(authUserId: string): Promise<string[]> {
  if (!db) throw new Error("Database not configured");

  const rolesResult = await db.execute(sql`
    SELECT ur.role
    FROM user_roles ur
    JOIN user_profile_map upm ON upm.profile_id = ur.user_id
    WHERE upm.user_id = ${authUserId}
    ORDER BY
      CASE ur.role
        WHEN 'admin' THEN 1
        WHEN 'staff' THEN 2
        WHEN 'organizer' THEN 3
        WHEN 'customer' THEN 4
        ELSE 5
      END
  `);

  return rolesResult.rows.map((r) => r["role"] as string);
}

export async function resolveProfileId(
  authUserId: string | null | undefined,
): Promise<string | null> {
  if (!authUserId) return null;

  const mapped = await db.execute(sql`
    SELECT profile_id FROM user_profile_map WHERE user_id = ${authUserId}
  `);
  if (mapped.rows[0]) {
    return mapped.rows[0]["profile_id"] as string;
  }

  if (UUID_REGEX.test(authUserId)) {
    const profile = await db.execute(sql`
      SELECT id FROM profiles WHERE id = ${authUserId}::uuid
    `);
    if (profile.rows[0]) {
      return profile.rows[0]["id"] as string;
    }
  }

  return null;
}

export interface PlatformSettings {
  commission_percentage: { value: number };
  booking_service_fee: { value: number };
  featured_event_price: { value: number };
  min_payout_amount: { value: number };
  payout_processing_fee: { value: number };
}

export async function getPlatformSettings(): Promise<PlatformSettings> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT key, value FROM platform_settings
  `);

  let settings: Record<string, { value: unknown }> = {};
  for (const row of result.rows) {
    settings[row["key"]] = { value: row["value"] };
  }

  const commissionValue = settings["commission_percentage"]?.value;
  const bookingFeeValue = settings["booking_service_fee"]?.value;
  const featuredValue = settings["featured_event_price"]?.value;
  const minPayoutValue = settings["min_payout_amount"]?.value;
  const payoutFeeValue = settings["payout_processing_fee"]?.value;

  return {
    commission_percentage:
      commissionValue != null ? { value: Number(String(commissionValue)) } : { value: 10 },
    booking_service_fee:
      bookingFeeValue != null ? { value: Number(String(bookingFeeValue)) } : { value: 50 },
    featured_event_price:
      featuredValue != null ? { value: Number(String(featuredValue)) } : { value: 1000 },
    min_payout_amount:
      minPayoutValue != null ? { value: Number(String(minPayoutValue)) } : { value: 1000 },
    payout_processing_fee:
      payoutFeeValue != null ? { value: Number(String(payoutFeeValue)) } : { value: 5 },
  };
}

export interface OwnerFinancialDashboard {
  grossTicketSales: number;
  platformCommission: number;
  bookingFees: number;
  promotionRevenue: number;
  paymentProcessingFees: number;
  refundsAndChargebacks: number;
  organiserEarnings: number;
  pendingPayouts: number;
  completedPayouts: number;
  netPlatformRevenue: number;
}

export async function getOwnerFinancialDashboard(): Promise<OwnerFinancialDashboard> {
  if (!db) throw new Error("Database not configured");

  const settings = await getPlatformSettings();

  // Gross ticket sales (sum of paid orders)
  const grossSalesResult = await db.execute(sql`
    SELECT COALESCE(SUM(amount_ngn), 0) as total FROM orders WHERE payment_status = 'paid'
  `);
  const grossTicketSales = Number(grossSalesResult.rows[0]?.["total"]);

  // Platform commission (percentage of gross ticket sales)
  const platformCommission = Math.round(
    grossTicketSales * (settings.commission_percentage.value / 100),
  );

  // Booking fees (flat fee per paid order)
  const bookingFeesResult = await db.execute(sql`
    SELECT COALESCE(COUNT(*) * \${settings.booking_service_fee.value}, 0) as total FROM orders WHERE payment_status = 'paid'
  `);
  const bookingFees = Number(bookingFeesResult.rows[0]?.["total"]);

  // Promotion revenue (featured events)
  const promotionRevenueResult = await db.execute(sql`
    SELECT COALESCE(SUM(price_ngn), 0) as total FROM featured_events
  `);
  const promotionRevenue = Number(promotionRevenueResult.rows[0]?.["total"]);

  // Payment processing fees (percentage of gross)
  const paymentProcessingFees = Math.round(
    grossTicketSales * (settings.payout_processing_fee.value / 100),
  );

  // Refunds and chargebacks (sum of refunded orders)
  const refundsResult = await db.execute(sql`
    SELECT COALESCE(SUM(amount_ngn), 0) as total FROM orders WHERE payment_status = 'refunded'
  `);
  const refundsAndChargebacks = Number(refundsResult.rows[0]?.["total"]);

  // Organiser earnings (gross - commission - booking fees portion attributable)
  // Organiser gets: ticket price - commission
  const organiserEarningsResult = await db.execute(sql`
    SELECT COALESCE(SUM(o.amount_ngn * (1 - ${settings.commission_percentage.value} / 100)), 0) as total
    FROM orders o WHERE o.payment_status = 'paid'
  `);
  const organiserEarnings = Number(organiserEarningsResult.rows[0]?.["total"]);

  // Pending payouts (organiser earnings not yet paid out)
  const pendingPayoutsResult = await db.execute(sql`
    SELECT COALESCE(SUM(amount_ngn), 0) as total FROM payments WHERE status = 'verified'
  `);
  const pendingPayouts = Number(pendingPayoutsResult.rows[0]?.["total"]);

  // Completed payouts (actually transferred)
  const completedPayoutsResult = await db.execute(sql`
    SELECT COALESCE(SUM(amount_ngn), 0) as total FROM payments WHERE status = 'completed'
  `);
  const completedPayouts = Number(completedPayoutsResult.rows[0]?.["total"]);

  // Net platform revenue = gross - organiser earnings - refunds - payment processing fees
  const netPlatformRevenue =
    grossTicketSales - organiserEarnings - refundsAndChargebacks - paymentProcessingFees;

  return {
    grossTicketSales,
    platformCommission,
    bookingFees,
    promotionRevenue,
    paymentProcessingFees,
    refundsAndChargebacks,
    organiserEarnings,
    pendingPayouts,
    completedPayouts,
    netPlatformRevenue,
  };
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  data: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export async function createNotification(
  userId: string,
  type: string,
  title: string,
  message: string,
  data: Record<string, unknown> = {},
): Promise<{ id: string }> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT * FROM public.create_notification(${userId}, ${type}, ${title}, ${message}, ${JSON.stringify(data)})
  `);

  if (!result.rows[0]) throw new Error("Failed to create notification");

  return { id: result.rows[0]["id"] as string };
}

export async function getUserNotifications(userId: string): Promise<Notification[]> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT id, type, title, message, data, is_read, created_at
    FROM notifications
    WHERE user_id = ${userId}::uuid
    ORDER BY created_at DESC
  `);

  return result.rows.map((row) => ({
    id: row["id"] as string,
    type: row["type"] as string,
    title: row["title"] as string,
    message: row["message"] as string,
    data: row["data"] as Record<string, unknown>,
    is_read: row["is_read"] as boolean,
    created_at: row["created_at"] as string,
  }));
}

export async function markNotificationRead(notificationId: string): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT * FROM public.mark_notification_read(${notificationId})
  `);

  return result.rows[0] ? true : false;
}

export async function markAllNotificationsRead(userId: string): Promise<boolean> {
  if (!db) throw new Error("Database not configured");

  const result = await db.execute(sql`
    SELECT * FROM public.mark_all_notifications_read(${userId})
  `);

  return result.rows[0] ? true : false;
}
