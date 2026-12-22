import { describe, expect, it } from "vitest";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

describe("database events", () => {
  it("should list events", async () => {
    const result = await db.execute(
      sql`SELECT id, name, slug, status, is_featured, organizer_id, starts_at FROM events ORDER BY is_featured DESC, starts_at ASC LIMIT 20`,
    );
    console.log("Events:", JSON.stringify(result.rows));
    expect(result.rows.length).toBeGreaterThan(0);
  });
});
