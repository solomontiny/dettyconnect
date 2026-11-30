import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/neon-queries-DUBrz80X.js
async function getOrderForCheckout(orderId, userId) {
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
	const row = result.rows[0];
	return {
		id: row["id"],
		amount_ngn: row["amount_ngn"],
		payment_status: row["payment_status"],
		transaction_reference: row["transaction_reference"],
		created_at: row["created_at"],
		user_id: row["user_id"],
		event_id: row["event_id"],
		events: row["events"],
		order_items: row["order_items"] || []
	};
}
async function getOrderById(orderId) {
	if (!db) throw new Error("Database not configured");
	const result = await db.execute(sql`
    SELECT id, amount_ngn, transaction_reference, payment_status, user_id, event_id
    FROM orders
    WHERE id = ${orderId}
  `);
	if (!result.rows[0]) return null;
	const row = result.rows[0];
	return {
		id: row["id"],
		amount_ngn: row["amount_ngn"],
		transaction_reference: row["transaction_reference"],
		payment_status: row["payment_status"],
		user_id: row["user_id"],
		event_id: row["event_id"]
	};
}
async function initializePaystackPayment(orderId, email, origin, paystackSecret) {
	const order = await getOrderById(orderId);
	if (!order) throw new Error("Order not found");
	const callbackUrl = `${origin}/checkout/${orderId}/verify`;
	const idempotencyKey = order.transaction_reference;
	const result = await (await fetch("https://api.paystack.co/transaction/initialize", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${paystackSecret}`,
			"Content-Type": "application/json",
			"Idempotency-Key": idempotencyKey
		},
		body: JSON.stringify({
			email,
			amount: order.amount_ngn * 100,
			reference: order.transaction_reference,
			callback_url: callbackUrl,
			metadata: { orderId },
			channels: [
				"card",
				"bank",
				"ussd",
				"qr",
				"mobile_money",
				"bank_transfer"
			]
		})
	})).json();
	if (!result.status) throw new Error(result.message || "Failed to initialize payment");
	return { authorizationUrl: result.data.authorization_url };
}
async function getOrganizerEvents(userId) {
	if (!db) throw new Error("Database not configured");
	const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);
	if (!organizerResult.rows[0]) return [];
	const organizerId = organizerResult.rows[0]["id"];
	return (await db.execute(sql`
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
  `)).rows.map((e) => ({
		...e,
		_count: {
			tickets: e.tickets?.length ?? 0,
			orders: e.orders?.length ?? 0
		},
		revenue: e.orders?.filter((o) => o.payment_status === "paid").reduce((sum, o) => sum + o.amount_ngn, 0) ?? 0
	}));
}
async function getOrganizerStats(userId) {
	if (!db) throw new Error("Database not configured");
	const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);
	if (!organizerResult.rows[0]) return {
		totalEvents: 0,
		publishedEvents: 0,
		totalTickets: 0,
		totalRevenue: 0
	};
	const organizerId = organizerResult.rows[0]["id"];
	const events = (await db.execute(sql`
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
  `)).rows;
	return {
		totalEvents: events.length,
		publishedEvents: events.filter((e) => e.status === "published").length,
		totalTickets: events.reduce((sum, e) => sum + (e.tickets?.length ?? 0), 0),
		totalRevenue: events.reduce((sum, e) => sum + (e.orders?.filter((o) => o.payment_status === "paid").reduce((s, o) => s + o.amount_ngn, 0) ?? 0), 0)
	};
}
async function createEvent(userId, data) {
	if (!db) throw new Error("Database not configured");
	const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);
	if (!organizerResult.rows[0]) throw new Error("Not an organizer");
	const organizerId = organizerResult.rows[0]["id"];
	const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString(36);
	const result = await db.execute(sql`
    INSERT INTO events (organizer_id, name, slug, description, category, starts_at, ends_at, venue, address, city, status)
    VALUES (${organizerId}, ${data.name}, ${slug}, ${data.description}, ${data.category}, ${data.starts_at}, ${data.ends_at}, ${data.venue}, ${data.address}, ${data.city}, 'draft')
    RETURNING id
  `);
	if (!result.rows[0]) return null;
	return { id: result.rows[0]["id"] };
}
async function updateEvent(userId, eventId, updates) {
	if (!db) throw new Error("Database not configured");
	const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);
	if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) throw new Error("Not organizer owner");
	const setClauses = Object.entries(updates).map(([key, value]) => `${key} = ${JSON.stringify(value)}`).join(", ");
	const result = await db.execute(sql`
    UPDATE events SET ${sql.raw(setClauses)}, updated_at = NOW()
    WHERE id = ${eventId}
    RETURNING id
  `);
	if (!result.rows[0]) return null;
	return { id: result.rows[0]["id"] };
}
async function deleteEvent(userId, eventId) {
	if (!db) throw new Error("Database not configured");
	const ownershipResult = await db.execute(sql`
    SELECT o.user_id FROM events e
    JOIN organizers o ON o.id = e.organizer_id
    WHERE e.id = ${eventId}
  `);
	if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) throw new Error("Not organizer owner");
	await db.execute(sql`DELETE FROM events WHERE id = ${eventId}`);
	return true;
}
async function getAdminUsers(search) {
	if (!db) throw new Error("Database not configured");
	const { q, role, page = "1", limit = "20" } = search;
	const pageNum = parseInt(page, 10);
	const limitNum = parseInt(limit, 10);
	const offset = (pageNum - 1) * limitNum;
	let whereClause = "";
	const params = [];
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
	const totalCount = parseInt(countResult.rows[0]?.["count"] || "0", 10);
	return {
		users: (await db.execute(sql`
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
  `)).rows.map((u) => ({
			id: u.id,
			email: u.email,
			full_name: u.full_name,
			created_at: u.created_at,
			roles: u.user_roles?.map((r) => r.role) ?? [],
			organizers: u.organizers ?? null
		})),
		totalCount,
		page: pageNum,
		totalPages: Math.ceil(totalCount / limitNum)
	};
}
async function getAdminEvents(search) {
	if (!db) throw new Error("Database not configured");
	const { q, status, page = "1", limit = "20" } = search;
	const pageNum = parseInt(page, 10);
	const limitNum = parseInt(limit, 10);
	const offset = (pageNum - 1) * limitNum;
	let whereClause = "";
	const params = [];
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
	const totalCount = parseInt(countResult.rows[0]?.["count"] || "0", 10);
	return {
		events: (await db.execute(sql`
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
  `)).rows.map((e) => ({
			...e,
			category: e.category,
			organizers: e.organizers,
			profiles: e.profiles
		})),
		totalCount,
		page: pageNum,
		totalPages: Math.ceil(totalCount / limitNum)
	};
}
async function getAdminOrders(search) {
	if (!db) throw new Error("Database not configured");
	const { status, page = "1", limit = "20" } = search;
	const pageNum = parseInt(page, 10);
	const limitNum = parseInt(limit, 10);
	const offset = (pageNum - 1) * limitNum;
	let whereClause = "";
	const params = [];
	if (status) {
		whereClause = "WHERE o.payment_status = $" + (params.length + 1);
		params.push(status);
	}
	params.push(limitNum, offset);
	const countResult = await db.execute(sql`
    SELECT COUNT(*) FROM orders o ${sql.raw(whereClause)}
  `);
	const totalCount = parseInt(countResult.rows[0]?.["count"] || "0", 10);
	return {
		orders: (await db.execute(sql`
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
  `)).rows.map((o) => ({
			...o,
			events: o.events,
			profiles: o.profiles
		})),
		totalCount,
		page: pageNum,
		totalPages: Math.ceil(totalCount / limitNum)
	};
}
async function updateUserRole(userId, role, action) {
	if (!db) throw new Error("Database not configured");
	if (action === "add") await db.execute(sql`
      INSERT INTO user_roles (user_id, role)
      VALUES (${userId}, ${role}::app_role)
      ON CONFLICT (user_id, role) DO NOTHING
    `);
	else await db.execute(sql`
      DELETE FROM user_roles WHERE user_id = ${userId} AND role = ${role}::app_role
    `);
	return true;
}
async function updateEventStatus(eventId, status) {
	if (!db) throw new Error("Database not configured");
	await db.execute(sql`
    UPDATE events SET status = ${status}::event_status, updated_at = NOW() WHERE id = ${eventId}
  `);
	return true;
}
async function getUserTickets(userId) {
	if (!db) throw new Error("Database not configured");
	return (await db.execute(sql`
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
  `)).rows.map((t) => ({
		...t,
		events: t.events,
		ticket_types: t.ticket_types
	}));
}
async function getUserOrders(userId) {
	if (!db) throw new Error("Database not configured");
	return (await db.execute(sql`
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
  `)).rows.map((o) => ({
		...o,
		events: o.events,
		order_items: o.order_items
	}));
}
async function getUserProfile(userId) {
	if (!db) throw new Error("Database not configured");
	const result = await db.execute(sql`
    SELECT p.*, u.email
    FROM profiles p
    JOIN "user" u ON u.id = (SELECT user_id FROM user_profile_map WHERE profile_id = p.id)
    WHERE p.id = ${userId}
  `);
	if (!result.rows[0]) return null;
	const row = result.rows[0];
	return {
		id: row["id"],
		full_name: row["full_name"],
		phone: row["phone"],
		avatar_url: row["avatar_url"],
		updated_at: row["updated_at"],
		email: row["email"]
	};
}
async function getOrganizerEventsForCheckin(userId) {
	if (!db) throw new Error("Database not configured");
	const organizerResult = await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `);
	if (!organizerResult.rows[0]) throw new Error("Not an organizer");
	const organizerId = organizerResult.rows[0]["id"];
	return (await db.execute(sql`
    SELECT id, name, status
    FROM events
    WHERE organizer_id = ${organizerId}
    AND status IN ('published', 'cancelled')
    ORDER BY starts_at ASC
  `)).rows.map((e) => ({
		id: e.id,
		name: e.name,
		status: e.status
	}));
}
async function getTicketDetails(ticketId, userId) {
	if (!db) throw new Error("Database not configured");
	const ownershipResult = await db.execute(sql`
    SELECT user_id FROM tickets WHERE id = ${ticketId}
  `);
	if (!ownershipResult.rows[0] || ownershipResult.rows[0]["user_id"] !== userId) return null;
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
	const row = result.rows[0];
	return {
		id: row["id"],
		ticket_number: row["ticket_number"],
		status: row["status"],
		created_at: row["created_at"],
		event_id: row["event_id"],
		ticket_type_id: row["ticket_type_id"],
		events: row["events"],
		ticket_types: row["ticket_types"]
	};
}
async function applyOrganizer(userId, data) {
	if (!db) throw new Error("Database not configured");
	if ((await db.execute(sql`
    SELECT id FROM organizers WHERE user_id = ${userId}
  `)).rows[0]) throw new Error("You already have an organizer application");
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
	return { id: result.rows[0]["id"] };
}
async function getAdminStats() {
	if (!db) throw new Error("Database not configured");
	const [usersResult, eventsResult, ordersResult, revenueResult] = await Promise.all([
		db.execute(sql`SELECT COUNT(*) FROM profiles`),
		db.execute(sql`SELECT COUNT(*) FROM events`),
		db.execute(sql`SELECT COUNT(*) FROM orders`),
		db.execute(sql`SELECT SUM(amount_ngn) as total FROM orders WHERE payment_status = 'paid'`)
	]);
	return {
		totalUsers: parseInt(usersResult.rows[0]?.["count"] || "0", 10),
		totalEvents: parseInt(eventsResult.rows[0]?.["count"] || "0", 10),
		totalOrders: parseInt(ordersResult.rows[0]?.["count"] || "0", 10),
		totalRevenue: parseInt(revenueResult.rows[0]?.["total"] || "0", 10)
	};
}
//#endregion
export { initializePaystackPayment as _, getAdminOrders as a, updateUserRole as b, getOrderById as c, getOrganizerEventsForCheckin as d, getOrganizerStats as f, getUserTickets as g, getUserProfile as h, getAdminEvents as i, getOrderForCheckout as l, getUserOrders as m, createEvent as n, getAdminStats as o, getTicketDetails as p, deleteEvent as r, getAdminUsers as s, applyOrganizer as t, getOrganizerEvents as u, updateEvent as v, updateEventStatus as y };
