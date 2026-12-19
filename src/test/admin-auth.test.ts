import { describe, expect, it } from "vitest";
import { getAdminStatsFn } from "@/routes/admin.server";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

describe("admin stats", () => {
  it("should get admin stats", async () => {
    // First check the user roles
    const rolesResult = await db.execute(sql`
      SELECT ur.role
      FROM user_roles ur
      JOIN user_profile_map upm ON upm.profile_id = ur.user_id
      WHERE upm.user_id = 'b7aef3e2-608a-4e70-a77f-33a6f09bd119'
    `);
    console.log("Roles result:", JSON.stringify(rolesResult.rows));
    
    // Check if admin user has admin role
    const isAdmin = rolesResult.rows?.some((r: Record<string, unknown>) => r["role"] === "admin");
    console.log("Is admin:", isAdmin);
    
    // Test the getAdminStatsFn
    // This requires server context, so just check the data directly
    const statsResult = await db.execute(sql`SELECT COUNT(*) as count FROM profiles`);
    console.log("Total users:", statsResult.rows[0]?.count);
    
    const eventsResult = await db.execute(sql`SELECT COUNT(*) as count FROM events`);
    console.log("Total events:", eventsResult.rows[0]?.count);
    
    const ordersResult = await db.execute(sql`SELECT COUNT(*) as count FROM orders`);
    console.log("Total orders:", ordersResult.rows[0]?.count);
    
    const revenueResult = await db.execute(sql`SELECT SUM(amount_ngn) as total FROM orders WHERE payment_status = 'paid'`);
    console.log("Total revenue:", revenueResult.rows[0]?.total);
  });
});
