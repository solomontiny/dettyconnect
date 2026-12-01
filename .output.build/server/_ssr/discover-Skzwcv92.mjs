import { nr as object, or as string } from "../_libs/@better-auth/core+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { $ as sql } from "../_libs/@better-auth/drizzle-adapter+[...].mjs";
import { t as db } from "./db-http-Dm812Ax9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-Skzwcv92.js
object({
	q: string().optional(),
	category: string().optional(),
	date_from: string().optional(),
	date_to: string().optional(),
	city: string().optional(),
	featured: string().optional(),
	page: string().optional(),
	limit: string().optional()
});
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
var DEMO_CITIES = [
	"Lagos",
	"Abuja",
	"Port Harcourt"
];
var getEvents_createServerFn_handler = createServerRpc({
	id: "7b2905a546f8c778ef20f30efda13ab02a6aedd5a719120322513c5278b08377",
	name: "getEvents",
	filename: "src/routes/discover.tsx"
}, (opts) => getEvents.__executeServer(opts));
var getEvents = createServerFn({ method: "GET" }).validator((search) => search).handler(getEvents_createServerFn_handler, async ({ data }) => {
	const { q, category, date_from, date_to, city, featured, page = "1", limit = "12" } = data;
	if (!db) {
		let demoEvents = [
			{
				id: "demo-1",
				name: "Afrobeats Festival Lagos",
				slug: "afrobeats-festival-lagos",
				description: "Experience the biggest Afrobeats festival of the year featuring top Nigerian and international artists. Three days of non-stop music, food, and culture.",
				category: "Music",
				banner_url: "/images/afrobeats-festival.png",
				starts_at: new Date(Date.now() + 6048e5).toISOString(),
				ends_at: new Date(Date.now() + 7776e5).toISOString(),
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
				name: "Detty December Stage",
				slug: "detty-december-stage",
				description: "The ultimate Detty December experience with live performances, DJ sets, and surprise guests. Welcome the new year in style!",
				category: "Festival",
				banner_url: "/images/detty-december-stage.png",
				starts_at: new Date(Date.now() + 12096e5).toISOString(),
				ends_at: new Date(Date.now() + 1296e6).toISOString(),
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
				name: "Lagos Cruise Party",
				slug: "lagos-cruise-party",
				description: "Sail along the Lagos coastline with premium drinks, live DJ, and stunning views of the city skyline. An unforgettable night on water.",
				category: "Music",
				banner_url: "/images/lagos-cruise.png",
				starts_at: new Date(Date.now() + 18144e5).toISOString(),
				ends_at: null,
				venue: "Five Cowries Terminal",
				address: "Falomo, Ikoyi",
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
				name: "Tech Connect Conference",
				slug: "tech-connect-conference",
				description: "Nigeria's premier technology conference bringing together developers, founders, and investors. Workshops, keynotes, and networking.",
				category: "Technology",
				banner_url: "/images/lagos-rooftop.png",
				starts_at: new Date(Date.now() + 2592e6).toISOString(),
				ends_at: new Date(Date.now() + 27648e5).toISOString(),
				venue: "Landmark Event Centre",
				address: "Water Corporation Rd, Victoria Island",
				city: "Lagos",
				status: "published",
				is_featured: false,
				ticket_types: [
					{
						id: "t8",
						name: "Student",
						price_ngn: 5e3,
						total_quantity: 100
					},
					{
						id: "t9",
						name: "Professional",
						price_ngn: 25e3,
						total_quantity: 200
					},
					{
						id: "t10",
						name: "Corporate",
						price_ngn: 5e4,
						total_quantity: 50
					}
				]
			},
			{
				id: "demo-5",
				name: "Lagos Rooftop Sundowner",
				slug: "lagos-rooftop-sundowner",
				description: "Chill vibes, great company, and the best sunset views in Lagos. Live acoustic sets and curated cocktails every Friday.",
				category: "Food & Drink",
				banner_url: "/images/lagos-rooftop.png",
				starts_at: new Date(Date.now() + 2592e5).toISOString(),
				ends_at: null,
				venue: "Sky Restaurant & Lounge",
				address: "12A Adeola Odeku St, Victoria Island",
				city: "Lagos",
				status: "published",
				is_featured: false,
				ticket_types: [{
					id: "t11",
					name: "Entry",
					price_ngn: 1e4,
					total_quantity: 100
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
					id: "t12",
					name: "Free Entry",
					price_ngn: 0,
					total_quantity: 80
				}]
			}
		];
		if (q) {
			const query = q.toLowerCase();
			demoEvents = demoEvents.filter((e) => e.name.toLowerCase().includes(query) || e.description.toLowerCase().includes(query) || e.venue.toLowerCase().includes(query));
		}
		if (category) demoEvents = demoEvents.filter((e) => e.category === category);
		if (city) demoEvents = demoEvents.filter((e) => e.city === city);
		if (featured === "true") demoEvents = demoEvents.filter((e) => e.is_featured);
		if (date_from) demoEvents = demoEvents.filter((e) => new Date(e.starts_at) >= new Date(date_from));
		if (date_to) demoEvents = demoEvents.filter((e) => new Date(e.starts_at) <= new Date(date_to));
		const totalCount = demoEvents.length;
		const pageNum = parseInt(page, 10);
		const limitNum = parseInt(limit, 10);
		const from = (pageNum - 1) * limitNum;
		const to = from + limitNum;
		return {
			events: demoEvents.slice(from, to),
			totalCount,
			page: pageNum,
			limit: limitNum,
			totalPages: Math.ceil(totalCount / limitNum)
		};
	}
	try {
		const pageNum = parseInt(page, 10);
		const limitNum = parseInt(limit, 10);
		const offset = (pageNum - 1) * limitNum;
		const conditions = [sql`e.status = 'published'`, sql`e.starts_at >= NOW()`];
		if (q) conditions.push(sql`(e.name ILIKE ${`%${q}%`} OR e.description ILIKE ${`%${q}%`} OR e.venue ILIKE ${`%${q}%`})`);
		if (category) conditions.push(sql`e.category = ${category}`);
		if (city) conditions.push(sql`e.city = ${city}`);
		if (featured === "true") conditions.push(sql`e.is_featured = true`);
		if (date_from) conditions.push(sql`e.starts_at >= ${date_from}`);
		if (date_to) conditions.push(sql`e.starts_at <= ${date_to}`);
		const whereClause = sql.join(conditions, sql` AND `);
		let countSql = sql`SELECT COUNT(DISTINCT e.id) as count FROM events e WHERE ${whereClause}`;
		const countResult = await db.execute(countSql);
		const totalCount = parseInt(countResult.rows[0]?.["count"] || "0", 10);
		let eventsSql = sql`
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
        WHERE ${whereClause}
        GROUP BY e.id
        ORDER BY e.starts_at ASC
        LIMIT ${limitNum} OFFSET ${offset}
      `;
		return {
			events: (await db.execute(eventsSql)).rows,
			totalCount,
			page: pageNum,
			limit: limitNum,
			totalPages: Math.ceil(totalCount / limitNum)
		};
	} catch (error) {
		console.error("[getEvents] Error:", error);
		return {
			events: [],
			totalCount: 0,
			page: 1,
			limit: 12,
			totalPages: 0
		};
	}
});
var getCategories_createServerFn_handler = createServerRpc({
	id: "df1963b585485b42ce7a0ce86ea62303195e9958aaf62acb68a28d280c024ba3",
	name: "getCategories",
	filename: "src/routes/discover.tsx"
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
var getCities_createServerFn_handler = createServerRpc({
	id: "64c14dc07526fe46f00bf98af0411cb915065ec6f34510c4f6f5d59c1f28ee0f",
	name: "getCities",
	filename: "src/routes/discover.tsx"
}, (opts) => getCities.__executeServer(opts));
var getCities = createServerFn({ method: "GET" }).validator((_) => {}).handler(getCities_createServerFn_handler, async () => {
	if (!db) return DEMO_CITIES;
	try {
		const cities = (await db.execute(sql`
        SELECT DISTINCT city
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
      `)).rows.map((e) => e["city"]);
		if (cities.length > 0) return cities;
	} catch (error) {
		console.error("[getCities] Error:", error);
	}
	return DEMO_CITIES;
});
//#endregion
export { getCategories_createServerFn_handler, getCities_createServerFn_handler, getEvents_createServerFn_handler };
