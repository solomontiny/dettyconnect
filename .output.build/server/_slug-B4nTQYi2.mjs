import { l as createServerFn } from "./_ssr/createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./_ssr/createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "./_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./_ssr/db-http-Dm812Ax9.mjs";
import { r as requireAuth, t as assertAuthorized } from "./_ssr/authz-BQLHp6KQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-B4nTQYi2.js
var DEMO_EVENT = {
	id: "demo-1",
	name: "DETTY DECEMBER FEST — HYPE",
	slug: "detty-december-fest-hype",
	description: "The biggest Detty December festival experience. HYPE edition brings you the hottest Afrobeats artists, surprise guests, and non-stop energy. Lagos' premier December festival.",
	category: "Festival",
	banner_url: "/images/event-01-hype-18-dec-2026.jpg",
	starts_at: "2026-12-18T20:00:00.000Z",
	ends_at: "2026-12-18T23:59:00.000Z",
	venue: "Eko Convention Center",
	address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
	city: "Lagos",
	status: "published",
	is_featured: true,
	organizer_id: "org-1",
	ticket_types: [
		{
			id: "t1",
			name: "Early Bird",
			price_ngn: 25e3,
			total_quantity: 100,
			reserved_quantity: 0,
			sold_quantity: 10,
			max_per_customer: 4,
			sales_start_at: null,
			sales_end_at: null
		},
		{
			id: "t2",
			name: "Regular",
			price_ngn: 35e3,
			total_quantity: 200,
			reserved_quantity: 0,
			sold_quantity: 25,
			max_per_customer: 4,
			sales_start_at: null,
			sales_end_at: null
		},
		{
			id: "t3",
			name: "VIP",
			price_ngn: 75e3,
			total_quantity: 50,
			reserved_quantity: 0,
			sold_quantity: 5,
			max_per_customer: 2,
			sales_start_at: null,
			sales_end_at: null
		}
	],
	organizers: {
		business_name: "DettyConnect Productions",
		contact_email: "events@dettyconnect.com",
		phone: "+234 800 123 4567",
		verification_status: "verified"
	}
};
var DEMO_EVENTS_MAP = {
	"detty-december-fest-hype": {
		...DEMO_EVENT,
		id: "demo-1",
		name: "DETTY DECEMBER FEST — HYPE",
		slug: "detty-december-fest-hype",
		banner_url: "/images/event-01-hype-18-dec-2026.jpg"
	},
	"detty-december-fest-dj-thinez": {
		...DEMO_EVENT,
		id: "demo-2",
		name: "DETTY DECEMBER FEST — DJ THINEZ",
		slug: "detty-december-fest-dj-thinez",
		category: "Music",
		banner_url: "/images/event-02-dj-thinez-24-dec-2026.jpg",
		starts_at: "2026-12-24T22:00:00.000Z",
		ends_at: "2026-12-25T06:00:00.000Z",
		venue: "Lagos Oriental Hotel",
		address: "3 Lekki Rd, Lekki Phase 1"
	},
	"tongba-christmas-owambe": {
		...DEMO_EVENT,
		id: "demo-3",
		name: "TONGBA CHRISTMAS — The Ultimate Christmas Owambé",
		slug: "tongba-christmas-owambe",
		category: "Festival",
		banner_url: "/images/event-03-tongba-christmas-25-dec-2026.jpg",
		starts_at: "2026-12-25T14:00:00.000Z",
		ends_at: "2026-12-25T23:59:00.000Z",
		venue: "Detty December Village",
		address: "Lagos, Nigeria"
	},
	"december-trademark-cebu": {
		...DEMO_EVENT,
		id: "demo-4",
		name: "DECEMBER at Trademark Cebu",
		slug: "december-trademark-cebu",
		category: "Music",
		banner_url: "/images/event-04-trademark-cebu-28-dec.jpg",
		starts_at: "2026-12-28T22:00:00.000Z",
		ends_at: "2026-12-29T05:00:00.000Z",
		venue: "Trademark Cebu",
		address: "Cebu, Philippines",
		city: "Cebu"
	},
	"lagos-detty-december-campaign": {
		...DEMO_EVENT,
		id: "demo-5",
		name: "Lagos Detty December Campaign",
		slug: "lagos-detty-december-campaign",
		category: "Festival",
		banner_url: "/images/event-05-lagos-dec-18-to-30-2026.jpg",
		starts_at: "2026-12-18T00:00:00.000Z",
		ends_at: "2026-12-30T23:59:00.000Z",
		venue: "Multiple venues across Lagos",
		address: "Lagos, Nigeria"
	}
};
var getEventBySlug_createServerFn_handler = createServerRpc({
	id: "451cab79e914298e97cfa4f4bd91be2811dcd387643fdcbe1967ef032be0dbd0",
	name: "getEventBySlug",
	filename: "src/routes/events/$slug.tsx"
}, (opts) => getEventBySlug.__executeServer(opts));
var getEventBySlug = createServerFn({ method: "POST" }).validator((slug) => slug).handler(getEventBySlug_createServerFn_handler, async ({ data: slug }) => {
	if (DEMO_EVENTS_MAP[slug]) return DEMO_EVENTS_MAP[slug];
	if (!db) return DEMO_EVENT;
	try {
		const result = await db.execute(sql`
        SELECT
          e.*,
          json_agg(
            json_build_object(
              'id', tt.id,
              'name', tt.name,
              'price_ngn', tt.price_ngn,
              'total_quantity', tt.total_quantity,
              'reserved_quantity', tt.reserved_quantity,
              'sold_quantity', tt.sold_quantity,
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
		if (result.rows.length > 0) return result.rows[0];
	} catch (error) {
		console.error("[getEventBySlug] Error:", error);
	}
	return DEMO_EVENT;
});
var createOrder_createServerFn_handler = createServerRpc({
	id: "bce60ed6286d96fa379bdb2df8e1688cb94296eb44048fb5cfaf6c2e3936d9ae",
	name: "createOrder",
	filename: "src/routes/events/$slug.tsx"
}, (opts) => createOrder.__executeServer(opts));
var createOrder = createServerFn({ method: "POST" }).validator((data) => data).handler(createOrder_createServerFn_handler, async ({ data, context }) => {
	const authResult = await requireAuth(context);
	assertAuthorized(authResult);
	const { eventId, ticketTypeId, quantity } = data;
	const userId = context.userId;
	if (!db) return {
		orderId: `demo-order-${Date.now()}`,
		transactionReference: `txn_${crypto.randomUUID()}`,
		amount: 0
	};
	try {
		const { rows } = await db.execute(sql`
        SELECT create_order_with_inventory(${userId}, ${eventId}, ${ticketTypeId}, ${quantity})
      `);
		const row = rows[0];
		const result = row ? row["create_order_with_inventory"] : void 0;
		if (!result.success) throw new Error(result.message || "Failed to create order");
		return {
			orderId: result.order_id,
			transactionReference: result.transaction_reference,
			amount: result.amount
		};
	} catch (error) {
		console.error("[createOrder] Error:", error);
		throw new Error("Failed to create order");
	}
});
//#endregion
export { createOrder_createServerFn_handler, getEventBySlug_createServerFn_handler };
