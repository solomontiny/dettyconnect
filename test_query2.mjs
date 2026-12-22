import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";
import { randomUUID } from "crypto";

const sqlClient = neon(
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
);
const db = drizzle(sqlClient);

async function test() {
  try {
    const profileId = randomUUID();
    const orgId = randomUUID();
    const eventId = randomUUID();
    const ticketId = randomUUID();

    // Insert a test profile
    await sqlClient.query(
      "INSERT INTO profiles (id, full_name, created_at, updated_at) VALUES ($1, $2, NOW(), NOW()) ON CONFLICT (id) DO NOTHING",
      [profileId, "Test User"],
    );

    // Insert a test organizer
    await sqlClient.query(
      "INSERT INTO organizers (id, user_id, business_name, contact_email, phone, verification_status, updated_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) ON CONFLICT (id) DO NOTHING",
      [orgId, profileId, "Test Org", "test@test.com", "+1234567890", "verified"],
    );

    // Insert a test event
    await sqlClient.query(
      "INSERT INTO events (id, name, slug, description, category, venue, address, city, status, is_featured, organizer_id, starts_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW() + INTERVAL '7 days', NOW()) ON CONFLICT (slug) DO NOTHING",
      [
        eventId,
        "Test Event",
        "test-event",
        "Test description",
        "Music",
        "Test Venue",
        "Test Address",
        "Lagos",
        "published",
        true,
        orgId,
      ],
    );

    // Insert a test ticket type
    await sqlClient.query(
      "INSERT INTO ticket_types (id, event_id, name, price_ngn, total_quantity, reserved_quantity, sold_quantity, max_per_customer) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING",
      [ticketId, eventId, "Test Ticket", 10000, 100, 0, 0, 4],
    );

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
      WHERE e.slug = 'test-event'
      GROUP BY e.id, o.id
    `);

    console.log("Result rows:", JSON.stringify(result.rows, null, 2));
    if (result.rows[0]) {
      console.log("Row keys:", Object.keys(result.rows[0]));
      console.log("ticket_types type:", typeof result.rows[0].ticket_types);
      console.log("organizers type:", typeof result.rows[0].organizers);
    }
  } catch (e) {
    console.log("Error:", e.message);
  }
}

test();
