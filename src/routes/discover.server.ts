import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { db } from "@/lib/db-http";
import { sql, asc } from "drizzle-orm";
import { DEMO_CATEGORIES, type EventItem } from "@/lib/events";

interface DiscoverFilters {
  q?: string | undefined;
  category?: string | undefined;
  date_from?: string | undefined;
  date_to?: string | undefined;
  city?: string | undefined;
  featured?: string | undefined;
  page?: string | undefined;
  limit?: string | undefined;
}

const ALL_SELECT_VALUE = "__all__";

export const getEvents = createServerFn({ method: "GET" })
  .validator((search: DiscoverFilters) => search)
  .handler(async ({ data: search }) => {
    if (!db) throw new Error("Database not configured");

    const {
      q,
      category,
      date_from,
      date_to,
      city,
      featured,
      page = "1",
      limit = "12",
    } = search ?? {};

    const conditions: string[] = [
      "status = 'published'",
      "starts_at >= NOW()",
    ];

    const params: any[] = [];
    let paramIndex = 1;

    if (q) {
      conditions.push(`(name ILIKE $${paramIndex} OR description ILIKE $${paramIndex} OR venue ILIKE $${paramIndex})`);
      params.push(`%${q}%`);
      paramIndex++;
    }
    if (category) {
      conditions.push(`category = $${paramIndex}`);
      params.push(category);
      paramIndex++;
    }
    if (city) {
      conditions.push(`city = $${paramIndex}`);
      params.push(city);
      paramIndex++;
    }
    if (featured === "true") {
      conditions.push("is_featured = true");
    }
    if (date_from) {
      conditions.push(`starts_at >= $${paramIndex}`);
      params.push(new Date(date_from));
      paramIndex++;
    }
    if (date_to) {
      conditions.push(`starts_at <= $${paramIndex}`);
      params.push(new Date(date_to));
      paramIndex++;
    }

    const whereClause = conditions.join(" AND ");
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 12);
    const offset = (pageNum - 1) * limitNum;

    const eventsQuery = sql.raw(`
      SELECT e.*, 
        json_agg(json_build_object(
          'id', tt.id,
          'name', tt.name,
          'price_ngn', tt.price_ngn,
          'total_quantity', tt.total_quantity
        )) FILTER (WHERE tt.id IS NOT NULL) as ticket_types
      FROM events e
      LEFT JOIN ticket_types tt ON tt.event_id = e.id
      WHERE ${sql.raw(whereClause)}
      GROUP BY e.id
      ORDER BY e.starts_at ASC
      LIMIT ${limitNum} OFFSET ${offset}
    `);

    const countQuery = sql.raw(`
      SELECT COUNT(*) FROM events WHERE ${sql.raw(whereClause)}
    `);

    const [eventsResult, countResult] = await Promise.all([
      db.execute(eventsQuery),
      db.execute(countQuery),
    ]);

    const count = parseInt((countResult.rows[0]?.['count'] as string) || "0", 10);

    return {
      events: eventsResult.rows as unknown as EventItem[],
      totalCount: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum),
    };
  });

export const getCategories = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) throw new Error("Database not configured");
    const data = await db.execute(sql`
      SELECT DISTINCT category FROM events 
      WHERE status = 'published' AND starts_at >= NOW()
    `);

    const categories = data.rows.map((e: any) => e.category);
    return categories;
  });

export const getCities = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    if (!db) throw new Error("Database not configured");
    const data = await db.execute(sql`
      SELECT DISTINCT city FROM events 
      WHERE status = 'published' AND starts_at >= NOW()
    `);

    const cities = data.rows.map((e: any) => e.city);
    return cities;
  });
