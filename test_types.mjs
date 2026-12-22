import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const sqlClient = neon(
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
);
const db = drizzle(sqlClient);

async function test() {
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
      WHERE e.slug = 'test-event'
      GROUP BY e.id, o.id
    `);

    if (result.rows[0]) {
      const row = result.rows[0];
      for (const [key, value] of Object.entries(row)) {
        console.log(`${key}: ${typeof value} = ${JSON.stringify(value).substring(0, 100)}`);
      }
    }
  } catch (e) {
    console.log("Error:", e.message);
  }
}

test();
