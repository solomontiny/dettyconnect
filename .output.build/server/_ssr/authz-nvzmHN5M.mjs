import { i as __toESM } from "../_runtime.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
(0, (/* @__PURE__ */ __toESM(require_react())).createContext)(void 0);
function assertDb() {
	if (!db) throw new Error("Database not configured");
	return db;
}
async function requireAuth(context) {
	if (!context?.userId) return {
		authorized: false,
		error: "Authentication required"
	};
	return { authorized: true };
}
async function requireOrganizer(context, eventId) {
	if (!context?.userId) return {
		authorized: false,
		error: "Authentication required"
	};
	if (eventId) {
		const database = assertDb();
		const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}
    `);
		if (!event.rows[0]) return {
			authorized: false,
			error: "Event not found"
		};
		const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${event.rows[0]["organizer_id"]}
    `);
		const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : void 0;
		if (!organizer.rows[0] || organizerUserId !== context.userId) return {
			authorized: false,
			error: "Not organizer of this event"
		};
	}
	return { authorized: true };
}
async function requireOrderOwnership(context, orderId) {
	if (!context?.userId) return {
		authorized: false,
		error: "Authentication required"
	};
	const order = await assertDb().execute(sql`
    SELECT user_id FROM orders WHERE id = ${orderId}
  `);
	if (!order.rows[0]) return {
		authorized: false,
		error: "Order not found"
	};
	if (order.rows[0]["user_id"] !== context.userId) return {
		authorized: false,
		error: "Not order owner"
	};
	return { authorized: true };
}
function assertAuthorized(result) {
	if (!result.authorized) throw new Error(result.error ?? "Unauthorized");
}
async function getUserRoles(context) {
	if (!context?.userId) return {
		roles: [],
		error: "Authentication required"
	};
	return { roles: (await assertDb().execute(sql`
    SELECT role FROM user_roles WHERE user_id = ${context.userId}
  `)).rows.map((r) => r["role"]) };
}
async function requireOrganizerOwnership(context, eventId) {
	if (!context?.userId) return {
		authorized: false,
		error: "Authentication required"
	};
	const database = assertDb();
	if (eventId) {
		const event = await database.execute(sql`
      SELECT organizer_id FROM events WHERE id = ${eventId}
    `);
		if (!event.rows[0]) return {
			authorized: false,
			error: "Event not found"
		};
		const eventOrganizerId = event.rows[0]["organizer_id"];
		const organizer = await database.execute(sql`
      SELECT user_id FROM organizers WHERE id = ${eventOrganizerId}
    `);
		const organizerUserId = organizer.rows[0] ? organizer.rows[0]["user_id"] : void 0;
		if (!organizer.rows[0] || organizerUserId !== context.userId) return {
			authorized: false,
			error: "Not organizer owner"
		};
	}
	return { authorized: true };
}
async function requireTicketOwnership(context, ticketId) {
	if (!context?.userId) return {
		authorized: false,
		error: "Authentication required"
	};
	const ticket = await assertDb().execute(sql`
    SELECT user_id FROM tickets WHERE id = ${ticketId}
  `);
	if (!ticket.rows[0]) return {
		authorized: false,
		error: "Ticket not found"
	};
	if (ticket.rows[0]["user_id"] !== context.userId) return {
		authorized: false,
		error: "Not ticket owner"
	};
	return { authorized: true };
}
//#endregion
export { requireOrganizer as a, requireOrderOwnership as i, getUserRoles as n, requireOrganizerOwnership as o, requireAuth as r, requireTicketOwnership as s, assertAuthorized as t };
