import { describe, expect, it } from "vitest";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

describe("database full", () => {
  it("should list all events with ticket types", async () => {
    const result = await db.execute(sql`
      SELECT e.*, json_agg(
        json_build_object(
          'id', tt.id,
          'name', tt.name,
          'price_ngn', tt.price_ngn,
          'total_quantity', tt.total_quantity
        )
      ) FILTER (WHERE tt.id IS NOT NULL) AS ticket_types
      FROM events e
      LEFT JOIN ticket_types tt ON tt.event_id = e.id
      GROUP BY e.id
      ORDER BY e.is_featured DESC, e.starts_at ASC
    `);
    console.log("Events with tickets:", JSON.stringify(result.rows, null, 2));
  });

  it("should check user_profile_map", async () => {
    const result = await db.execute(sql`SELECT * FROM user_profile_map LIMIT 5`);
    console.log("user_profile_map:", JSON.stringify(result.rows));
  });

  it("should check organizers", async () => {
    const result = await db.execute(sql`SELECT * FROM organizers LIMIT 5`);
    console.log("organizers:", JSON.stringify(result.rows));
  });

  it("should check user_roles", async () => {
    const result = await db.execute(sql`SELECT * FROM user_roles LIMIT 10`);
    console.log("user_roles:", JSON.stringify(result.rows));
  });

  it("should check profiles", async () => {
    const result = await db.execute(sql`SELECT * FROM profiles LIMIT 5`);
    console.log("profiles:", JSON.stringify(result.rows));
  });
});
