import { describe, expect, it } from "vitest";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

describe("getFeaturedEvents direct query", () => {
  it("should return featured events from database", async () => {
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
      ORDER BY e.is_featured DESC, e.starts_at ASC
      LIMIT 6
    `);
    console.log("Featured events:", JSON.stringify(result.rows, null, 2));
    expect(result.rows.length).toBeGreaterThan(0);
  });
});
