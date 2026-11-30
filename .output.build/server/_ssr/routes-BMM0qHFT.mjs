import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BMM0qHFT.js
var DEMO_EVENTS = [
	{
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
		ticket_types: [
			{
				id: "t1",
				name: "Early Bird",
				price_ngn: 25e3,
				total_quantity: 100
			},
			{
				id: "t2",
				name: "Regular",
				price_ngn: 35e3,
				total_quantity: 200
			},
			{
				id: "t3",
				name: "VIP",
				price_ngn: 75e3,
				total_quantity: 50
			}
		]
	},
	{
		id: "demo-2",
		name: "DETTY DECEMBER FEST — DJ THINEZ",
		slug: "detty-december-fest-dj-thinez",
		description: "DJ Thinez takes over the decks for an unforgettable Detty December night. Expect the best of Amapiano, Afrobeats, and Afro-house until sunrise.",
		category: "Music",
		banner_url: "/images/event-02-dj-thinez-24-dec-2026.jpg",
		starts_at: "2026-12-24T22:00:00.000Z",
		ends_at: "2026-12-25T06:00:00.000Z",
		venue: "Lagos Oriental Hotel",
		address: "3 Lekki Rd, Lekki Phase 1",
		city: "Lagos",
		status: "published",
		is_featured: true,
		ticket_types: [{
			id: "t4",
			name: "General",
			price_ngn: 15e3,
			total_quantity: 300
		}, {
			id: "t5",
			name: "Premium",
			price_ngn: 3e4,
			total_quantity: 100
		}]
	},
	{
		id: "demo-3",
		name: "TONGBA CHRISTMAS — The Ultimate Christmas Owambé",
		slug: "tongba-christmas-owambe",
		description: "The ultimate Christmas Owambé experience. Premium food, drinks, live bands, and the best Christmas vibes in Lagos. Celebrate in style at Detty December Village.",
		category: "Festival",
		banner_url: "/images/event-03-tongba-christmas-25-dec-2026.jpg",
		starts_at: "2026-12-25T14:00:00.000Z",
		ends_at: "2026-12-25T23:59:00.000Z",
		venue: "Detty December Village",
		address: "Lagos, Nigeria",
		city: "Lagos",
		status: "published",
		is_featured: true,
		ticket_types: [{
			id: "t6",
			name: "Standard",
			price_ngn: 2e4,
			total_quantity: 150
		}, {
			id: "t7",
			name: "Couples",
			price_ngn: 35e3,
			total_quantity: 50
		}]
	},
	{
		id: "demo-4",
		name: "DECEMBER at Trademark Cebu",
		slug: "december-trademark-cebu",
		description: "Special December event at Trademark Cebu. Premium nightlife experience in Cebu. Location verified: Cebu, Philippines — not Lagos.",
		category: "Music",
		banner_url: "/images/event-04-trademark-cebu-28-dec.jpg",
		starts_at: "2026-12-28T22:00:00.000Z",
		ends_at: "2026-12-29T05:00:00.000Z",
		venue: "Trademark Cebu",
		address: "Cebu, Philippines",
		city: "Cebu",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t8",
			name: "Entry",
			price_ngn: 1e4,
			total_quantity: 100
		}]
	},
	{
		id: "demo-5",
		name: "Lagos Detty December Campaign",
		slug: "lagos-detty-december-campaign",
		description: "The official Lagos Detty December season campaign running December 18-30. Multiple venues, non-stop events, and the ultimate Lagos December experience.",
		category: "Festival",
		banner_url: "/images/event-05-lagos-dec-18-to-30-2026.jpg",
		starts_at: "2026-12-18T00:00:00.000Z",
		ends_at: "2026-12-30T23:59:00.000Z",
		venue: "Multiple venues across Lagos",
		address: "Lagos, Nigeria",
		city: "Lagos",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t9",
			name: "Season Pass",
			price_ngn: 5e4,
			total_quantity: 50
		}]
	},
	{
		id: "demo-6",
		name: "Startup Founders Mixer",
		slug: "startup-founders-mixer",
		description: "Connect with fellow founders, investors, and mentors in Lagos' growing startup ecosystem. Pitch practice and expert panels included.",
		category: "Business",
		banner_url: null,
		starts_at: new Date(Date.now() + 864e6).toISOString(),
		ends_at: null,
		venue: "CcHub",
		address: "294 Herbert Macaulay Way, Yaba",
		city: "Lagos",
		status: "published",
		is_featured: false,
		ticket_types: [{
			id: "t10",
			name: "Free Entry",
			price_ngn: 0,
			total_quantity: 80
		}]
	}
];
var DEMO_CATEGORIES = [
	"Music",
	"Festival",
	"Technology",
	"Food & Drink",
	"Business",
	"Networking",
	"Arts",
	"Sports"
];
var getFeaturedEvents_createServerFn_handler = createServerRpc({
	id: "8c7a30145d6da1382f535993aca1625d31e0a4e9b9657bb300868901e0ff41f1",
	name: "getFeaturedEvents",
	filename: "src/routes/index.tsx"
}, (opts) => getFeaturedEvents.__executeServer(opts));
var getFeaturedEvents = createServerFn({ method: "GET" }).validator((_) => {}).handler(getFeaturedEvents_createServerFn_handler, async () => {
	if (!db) return DEMO_EVENTS.filter((e) => e.is_featured);
	try {
		const result = await db.execute(sql`
        SELECT
          e.*,
          json_agg(
            json_build_object(
              'id', tt.id,
              'name', tt.name,
              'price_ngn', tt.price_ngn,
              'total_quantity', tt.total_quantity
            )
          ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types
        FROM events e
        LEFT JOIN ticket_types tt ON tt.event_id = e.id
        WHERE e.status = 'published'
        AND e.is_featured = true
        AND e.starts_at >= NOW()
        GROUP BY e.id
        ORDER BY e.starts_at ASC
        LIMIT 6
      `);
		if (result.rows.length > 0) return result.rows;
	} catch (error) {
		console.error("[getFeaturedEvents] Error:", error);
	}
	return DEMO_EVENTS.filter((e) => e.is_featured);
});
var getUpcomingEvents_createServerFn_handler = createServerRpc({
	id: "e7d56f4647bf6d00018325ae10f3cacc498f3f1bc2a37d25c2ce19ecdcca6614",
	name: "getUpcomingEvents",
	filename: "src/routes/index.tsx"
}, (opts) => getUpcomingEvents.__executeServer(opts));
var getUpcomingEvents = createServerFn({ method: "GET" }).validator((_) => {}).handler(getUpcomingEvents_createServerFn_handler, async () => {
	if (!db) return DEMO_EVENTS;
	try {
		const result = await db.execute(sql`
        SELECT
          e.*,
          json_agg(
            json_build_object(
              'id', tt.id,
              'name', tt.name,
              'price_ngn', tt.price_ngn,
              'total_quantity', tt.total_quantity
            )
          ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types
        FROM events e
        LEFT JOIN ticket_types tt ON tt.event_id = e.id
        WHERE e.status = 'published'
        AND e.starts_at >= NOW()
        GROUP BY e.id
        ORDER BY e.starts_at ASC
        LIMIT 8
      `);
		if (result.rows.length > 0) return result.rows;
	} catch (error) {
		console.error("[getUpcomingEvents] Error:", error);
	}
	return DEMO_EVENTS;
});
var getCategories_createServerFn_handler = createServerRpc({
	id: "28ebaeefda47b7ddb4dac102cc2fc536e6092f2a91ca521f2c59329d90d3032f",
	name: "getCategories",
	filename: "src/routes/index.tsx"
}, (opts) => getCategories.__executeServer(opts));
var getCategories = createServerFn({ method: "GET" }).validator((_) => {}).handler(getCategories_createServerFn_handler, async () => {
	if (!db) return DEMO_CATEGORIES;
	try {
		const categories = (await db.execute(sql`
        SELECT DISTINCT category
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
      `)).rows.map((e) => e["category"]);
		if (categories.length > 0) return categories;
	} catch (error) {
		console.error("[getCategories] Error:", error);
	}
	return DEMO_CATEGORIES;
});
//#endregion
export { getCategories_createServerFn_handler, getFeaturedEvents_createServerFn_handler, getUpcomingEvents_createServerFn_handler };
