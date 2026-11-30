import { db } from "./db-http";
import { sql } from "drizzle-orm";
import { getAvailableTicketCount, type EventItem } from "./events";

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
  return {
    id: row["id"] as string,
    name: row["name"] as string,
    slug: row["slug"] as string,
    description: row["description"] as string,
    category: row["category"] as string,
    banner_url: row["banner_url"] as string | null,
    starts_at: row["starts_at"] as string,
    ends_at: row["ends_at"] as string | null,
    venue: row["venue"] as string,
    address: row["address"] as string,
    city: row["city"] as string,
    status: row["status"] as string,
    is_featured: row["is_featured"] as boolean,
    organizer_id: row["organizer_id"] as string,
    ticket_types: (row["ticket_types"] as EventWithDetails["ticket_types"]) || [],
    organizers: row["organizers"] as EventWithDetails["organizers"],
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

export async function getOrderForCheckout(orderId: string, userId: string): Promise<OrderWithDetails | null> {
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
  return {
    id: row["id"] as string,
    amount_ngn: row["amount_ngn"] as number,
    payment_status: row["payment_status"] as string,
    transaction_reference: row["transaction_reference"] as string,
    created_at: row["created_at"] as string,
    user_id: row["user_id"] as string,
    event_id: row["event_id"] as string,
    events: row["events"] as OrderWithDetails["events"],
    order_items: (row["order_items"] as OrderWithDetails["order_items"]) || [],
  };
}

export async function getOrderById(orderId: string): Promise<{ id: string; amount_ngn: number; transaction_reference: string; payment_status: string; user_id: string; event_id: string } | null> {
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
  paystackSecret: string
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
    ORDER BY e.created_at DESC
  `);

  return (result.rows as Array<{
    _count?: { tickets: number; orders: number };
    revenue?: number;
    tickets?: unknown[];
    orders?: Array<{ payment_status: string; amount_ngn: number }>;
  }>).map((e) => ({
    ...e,
    _count: {
      tickets: e.tickets?.length ?? 0,
      orders: e.orders?.length ?? 0,
    },
    revenue:
      e.orders
        ?.filter((o) => o.payment_status === "paid")
        .reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0,
  })) as OrganizerEvent[];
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
      (e.orders
        ?.filter((o) => o.payment_status === "paid")
        .reduce((s, o) => s + o.amount_ngn, 0) ?? 0),
    0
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
  }
): Promise<{ id: string } | null> {
  if (!db) throw new Error("Database not configured");

  const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (!organizerResult.rows[0]) throw new Error("Not an organizer");

  const organizerId = organizerResult.rows[0]["id"] as string;

  const slug =
    data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Date.now().toString(36);

  const result = await db.execute(sql`
    INSERT INTO events (organizer_id, name, slug, description, category, starts_at, ends_at, venue, address, city, status)
    VALUES (${organizerId}, ${data.name}, ${slug}, ${data.description}, ${data.category}, ${data.starts_at}, ${data.ends_at}, ${data.venue}, ${data.address}, ${data.city}, 'draft')
    RETURNING id
  `);

  if (!result.rows[0]) return null;
  return { id: result.rows[0]["id"] as string };
}

export async function updateEvent(
  userId: string,
  eventId: string,
  updates: Record<string, unknown>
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

  const setClauses = Object.entries(updates)
    .map(([key, value]) => `${key} = ${JSON.stringify(value)}`)
    .join(", ");

  const result = await db.execute(sql`
    UPDATE events SET ${sql.raw(setClauses)}, updated_at = NOW()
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
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const offset = (pageNum - 1) * limitNum;

  let whereClause = "";
  const params: unknown[] = [];

  if (q) {
    whereClause = "WHERE (p.full_name ILIKE $" + (params.length + 1) + " OR p.email ILIKE $" + (params.length + 2) + ")";
    params.push(`%${q}%`, `%${q}%`);
  }

  if (role) {
    const roleParamIndex = params.length + 1;
    whereClause += (whereClause ? " AND " : " WHERE ") + `EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = p.id AND ur.role = $${roleParamIndex})`;
    params.push(role);
  }

  params.push(limitNum, offset);

  const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM profiles p ${sql.raw(whereClause)}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const usersResult = await db.execute(sql`
    SELECT
      p.id,
      p.email,
      p.full_name,
      p.created_at,
      json_agg(json_build_object('role', ur.role)) FILTER (WHERE ur.id IS NOT NULL) AS user_roles,
      json_build_object('verification_status', o.verification_status) AS organizers
    FROM profiles p
    LEFT JOIN user_roles ur ON ur.user_id = p.id
    LEFT JOIN organizers o ON o.user_id = p.id
    ${sql.raw(whereClause)}
    GROUP BY p.id, p.email, p.full_name, p.created_at, o.verification_status
    ORDER BY p.created_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const users = (usersResult.rows as Array<{
    id: string;
    email: string;
    full_name: string;
    created_at: string;
    user_roles?: Array<{ role: string }>;
    organizers?: { verification_status: string } | null;
  }>).map((u) => ({
    id: u.id,
    email: u.email,
    full_name: u.full_name,
    created_at: u.created_at,
    roles: u.user_roles?.map((r) => r.role) ?? [],
    organizers: u.organizers ?? null,
  })) as AdminUser[];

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
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const offset = (pageNum - 1) * limitNum;

  let whereClause = "";
  const params: unknown[] = [];

  if (q) {
    whereClause = "WHERE (e.name ILIKE $" + (params.length + 1) + " OR e.description ILIKE $" + (params.length + 2) + ")";
    params.push(`%${q}%`, `%${q}%`);
  }

  if (status) {
    const statusParamIndex = params.length + 1;
    whereClause += (whereClause ? " AND " : " WHERE ") + `e.status = $${statusParamIndex}`;
    params.push(status);
  }

  params.push(limitNum, offset);

  const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM events e ${sql.raw(whereClause)}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const eventsResult = await db.execute(sql`
    SELECT
      e.*,
      json_build_object('business_name', o.business_name, 'user_id', o.user_id) AS organizers,
      json_build_object('full_name', p.full_name, 'email', p.email) AS profiles
    FROM events e
    LEFT JOIN organizers o ON o.id = e.organizer_id
    LEFT JOIN profiles p ON p.id = o.user_id
    ${sql.raw(whereClause)}
    ORDER BY e.created_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const events = (eventsResult.rows as Array<{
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
  }>).map((e) => ({
    ...e,
    category: e.category,
    organizers: e.organizers,
    profiles: e.profiles,
  })) as AdminEvent[];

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
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const offset = (pageNum - 1) * limitNum;

  let whereClause = "";
  const params: unknown[] = [];

  if (status) {
    whereClause = "WHERE o.payment_status = $" + (params.length + 1);
    params.push(status);
  }

  params.push(limitNum, offset);

  const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM orders o ${sql.raw(whereClause)}
  `);

  const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

  const ordersResult = await db.execute(sql`
    SELECT
      o.*,
      json_build_object('name', e.name) AS events,
      json_build_object('full_name', p.full_name, 'email', p.email) AS profiles
    FROM orders o
    LEFT JOIN events e ON e.id = o.event_id
    LEFT JOIN profiles p ON p.id = o.user_id
    ${sql.raw(whereClause)}
    ORDER BY o.created_at DESC
    LIMIT ${limitNum} OFFSET ${offset}
  `);

  const orders = (ordersResult.rows as Array<{
    id: string;
    amount_ngn: number;
    payment_status: string;
    transaction_reference: string;
    created_at: string;
    events: { name: string } | null;
    profiles: { full_name: string; email: string } | null;
  }>).map((o) => ({
    ...o,
    events: o.events,
    profiles: o.profiles,
  })) as AdminOrder[];

  return {
    orders,
    totalCount,
    page: pageNum,
    totalPages: Math.ceil(totalCount / limitNum),
  };
}

export async function updateUserRole(userId: string, role: string, action: "add" | "remove"): Promise<boolean> {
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
        'category', e.category,
        'category', e.category
      ) AS events,
      json_build_object('name', tt.name, 'price_ngn', tt.price_ngn) AS ticket_types
    FROM tickets t
    JOIN events e ON e.id = t.event_id
    JOIN ticket_types tt ON tt.id = t.ticket_type_id
    WHERE t.user_id = ${userId}
    ORDER BY t.created_at DESC
  `);

  return (result.rows as Array<{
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
  }>).map((t) => ({
    ...t,
    events: t.events,
    ticket_types: t.ticket_types,
  })) as TicketWithEvent[];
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

  return (result.rows as Array<{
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
  }>).map((o) => ({
    ...o,
    events: o.events,
    order_items: o.order_items,
  })) as OrderWithItems[];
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
    SELECT p.*, u.email
    FROM profiles p
    JOIN "user" u ON u.id = (SELECT user_id FROM user_profile_map WHERE profile_id = p.id)
    WHERE p.id = ${userId}
  `);

  if (!result.rows[0]) return null;

  const row = result.rows[0] as Record<string, unknown>;
  return {
    id: row["id"] as string,
    full_name: row["full_name"] as string,
    phone: row["phone"] as string | null,
    avatar_url: row["avatar_url"] as string | null,
    updated_at: row["updated_at"] as string,
    email: row["email"] as string,
  };
}

export async function getOrganizerEventsForCheckin(userId: string): Promise<Array<{ id: string; name: string; status: string }>> {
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

export async function getTicketDetails(ticketId: string, userId: string): Promise<TicketWithDetails | null> {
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
        'category', e.category,
        'category', e.category
      ) AS events,
      json_build_object('name', tt.name, 'price_ngn', tt.price_ngn) AS ticket_types
    FROM tickets t
    JOIN events e ON e.id = t.event_id
    JOIN ticket_types tt ON tt.id = t.ticket_type_id
    WHERE t.id = ${ticketId}
  `);

  if (!result.rows[0]) return null;
  const row = result.rows[0] as Record<string, unknown>;
  return {
    id: row["id"] as string,
    ticket_number: row["ticket_number"] as string,
    status: row["status"] as string,
    created_at: row["created_at"] as string,
    event_id: row["event_id"] as string,
    ticket_type_id: row["ticket_type_id"] as string,
    events: row["events"] as TicketWithDetails["events"],
    ticket_types: row["ticket_types"] as TicketWithDetails["ticket_types"],
  };
}

export interface ApplyOrganizerData {
  business_name: string;
  contact_email: string;
  phone: string;
  description: string;
}

export async function applyOrganizer(userId: string, data: ApplyOrganizerData): Promise<{ id: string }> {
  if (!db) throw new Error("Database not configured");

  const existing = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);

  if (existing.rows[0]) {
    throw new Error("You already have an organizer application");
  }

  const result = await db.execute(sql`
    INSERT INTO organizers (user_id, business_name, contact_email, phone, verification_status)
    VALUES (${userId}, ${data.business_name}, ${data.contact_email}, ${data.phone}, 'pending')
    RETURNING id
  `);

  if (!result.rows[0]) throw new Error("Failed to create organizer");

  await db.execute(sql`
    INSERT INTO user_roles (user_id, role)
    VALUES (${userId}, 'organizer')
    ON CONFLICT (user_id, role) DO NOTHING
  `);

  return { id: result.rows[0]["id"] as string };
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
  transactionReference: string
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
    return { success: false, order_id: undefined, message: "User profile not found", amount_ngn: undefined };
  }

  const profileId = profileResult.rows[0]["profile_id"] as string;

  const result = await db.execute(sql`
    SELECT * FROM create_order_with_inventory(${profileId}::uuid, ${eventId}::uuid, ${ticketTypeId}::uuid, ${quantity}, ${transactionReference})
  `);

  if (!result.rows[0]) {
    return { success: false, order_id: undefined, message: "Failed to create order", amount_ngn: undefined };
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
  provider: string = "paystack"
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

export async function verifyTransactionWithPaystack(reference: string, secretKey: string): Promise<{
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

export async function verifyPaystackSignature(payload: string, signature: string | null, secret: string): Promise<boolean> {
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

export async function linkUserToProfile(betterAuthUserId: string, profileId: string): Promise<boolean> {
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
