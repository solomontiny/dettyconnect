import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { getTicketmasterLagosEvents, type ExternalEventListing } from "@/lib/event-providers";
import { format, isToday, isTomorrow, startOfWeek, endOfWeek, addDays } from "date-fns";
import { normalizeDiscoverRow, type NearbyEvent, haversineDistance } from "@/lib/near-you";

const nearbySearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  date_filter: z.string().optional(),
  distance: z.string().optional(),
  city: z.string().optional(),
  lat: z.string().optional(),
  lng: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
  view: z.string().optional(),
});

type NearbyFilters = z.infer<typeof nearbySearchSchema>;

export const getNearbyEvents = createServerFn({ method: "GET" })
  .validator((search: NearbyFilters) => search)
  .handler(async ({ data }) => {
    const {
      q,
      category,
      date_filter,
      distance,
      city,
      lat,
      lng,
      page = "1",
      limit = "12",
      view,
    } = data;

    if (!db) return { events: [], totalCount: 0, page: 1, limit: 12, totalPages: 0 };

    try {
      const pageNum = parseInt(page, 10);
      const limitNum = parseInt(limit, 10);
      const offset = (pageNum - 1) * limitNum;
      const userLat = lat ? parseFloat(lat) : null;
      const userLng = lng ? parseFloat(lng) : null;
      const maxDistance = distance ? parseInt(distance, 10) : 50;

      const conditions: Array<ReturnType<typeof sql>> = [
        sql`e.status = 'published'`,
        sql`e.starts_at >= NOW()`,
      ];

      if (q) {
        conditions.push(
          sql`(e.name ILIKE ${`%${q}%`} OR e.description ILIKE ${`%${q}%`} OR e.venue ILIKE ${`%${q}%`})`,
        );
      }
      if (category) {
        conditions.push(sql`e.category = ${category}`);
      }
      if (city) {
        conditions.push(sql`e.city = ${city}`);
      }

      // Date filter
      const now = new Date();
      if (date_filter === "tonight") {
        const endOfToday = new Date(now);
        endOfToday.setHours(23, 59, 59, 999);
        conditions.push(sql`e.starts_at <= ${endOfToday.toISOString()}`);
      } else if (date_filter === "tomorrow") {
        const startOfTomorrow = new Date(now);
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);
        startOfTomorrow.setHours(0, 0, 0, 0);
        const endOfTomorrow = new Date(startOfTomorrow);
        endOfTomorrow.setHours(23, 59, 59, 999);
        conditions.push(sql`e.starts_at >= ${startOfTomorrow.toISOString()}`);
        conditions.push(sql`e.starts_at <= ${endOfTomorrow.toISOString()}`);
      } else if (date_filter === "weekend") {
        const startOfWeekend = new Date(now);
        const day = startOfWeekend.getDay();
        const daysUntilSaturday = (6 - day + 7) % 7 || 7;
        startOfWeekend.setDate(startOfWeekend.getDate() + daysUntilSaturday);
        startOfWeekend.setHours(0, 0, 0, 0);
        const endOfWeekend = new Date(startOfWeekend);
        endOfWeekend.setDate(endOfWeekend.getDate() + 1);
        endOfWeekend.setHours(23, 59, 59, 999);
        conditions.push(sql`e.starts_at >= ${startOfWeekend.toISOString()}`);
        conditions.push(sql`e.starts_at <= ${endOfWeekend.toISOString()}`);
      } else if (date_filter === "upcoming") {
        // Default: all upcoming events (already covered by e.starts_at >= NOW())
      }

      const whereClause = sql.join(conditions, sql` AND `);

      // Count total
      const countSql = sql`SELECT COUNT(DISTINCT e.id) as count FROM events e WHERE ${whereClause}`;
      const countResult = await db.execute(countSql);
      const totalCount = parseInt((countResult.rows[0]?.["count"] as string) || "0", 10);

      // Get events with ticket types and coordinates
      const eventsSql = sql`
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
      const result = await db.execute(eventsSql);

      let events = result.rows.map(normalizeDiscoverRow);

      // Filter by distance if user location is provided
      if (
        userLat !== null &&
        userLng !== null &&
        !Number.isNaN(userLat) &&
        !Number.isNaN(userLng)
      ) {
        events = events
          .map((event) => {
            if (event.latitude && event.longitude) {
              const eventLat = parseFloat(event.latitude);
              const eventLng = parseFloat(event.longitude);
              if (!Number.isNaN(eventLat) && !Number.isNaN(eventLng)) {
                const distance_km = haversineDistance(userLat, userLng, eventLat, eventLng);
                return { ...event, distance_km };
              }
            }
            return { ...event, distance_km: null };
          })
          .filter((event) => event.distance_km === null || event.distance_km <= maxDistance)
          .sort((a, b) => {
            // Sort by distance first (nulls last), then by date
            if (a.distance_km !== null && b.distance_km !== null) {
              return a.distance_km - b.distance_km;
            }
            if (a.distance_km !== null) return -1;
            if (b.distance_km !== null) return 1;
            return new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime();
          });
      }

      return {
        events,
        totalCount: events.length,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(events.length / limitNum),
      };
    } catch (error) {
      console.error("[getNearbyEvents] Error:", error);
      throw error;
    }
  });

export const getCategories = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT DISTINCT category
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
        AND category IS NOT NULL
        AND category <> ''
      `);

      const categories = result.rows.map((e) => e["category"] as string);
      if (categories.length > 0) return categories;
    } catch (error) {
      console.error("[getCategories] Error:", error);
      throw error;
    }
    return [];
  });

export const getCities = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) return [];

    try {
      const result = await db.execute(sql`
        SELECT DISTINCT city
        FROM events
        WHERE status = 'published'
        AND starts_at >= NOW()
        AND city IS NOT NULL
        AND city <> ''
      `);

      const cities = result.rows.map((e) => e["city"] as string);
      if (cities.length > 0) return cities;
    } catch (error) {
      console.error("[getCities] Error:", error);
      throw error;
    }
    return [];
  });

export const getExternalEvents = createServerFn({ method: "GET" })
  .validator((filters: Pick<NearbyFilters, "q" | "category" | "city">) => filters)
  .handler(async ({ data }): Promise<ExternalEventListing[]> => {
    const apiKey =
      globalThis.__env__?.["TICKETMASTER_API_KEY"] ?? process.env["TICKETMASTER_API_KEY"];
    if (!apiKey) {
      console.warn(
        "[Ticketmaster] TICKETMASTER_API_KEY not configured. External event discovery disabled.",
      );
      return [];
    }

    try {
      const options: { city?: string; category?: string } = {};
      if (data.city) options.city = data.city;
      if (data.category) options.category = data.category;
      return await getTicketmasterLagosEvents(apiKey, options);
    } catch (error) {
      console.error("[Ticketmaster discovery] External listings unavailable:", error);
      return [];
    }
  });
