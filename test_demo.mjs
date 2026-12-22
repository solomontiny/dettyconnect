import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";

const sqlClient = neon(
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
);
const db = drizzle(sqlClient);

async function test() {
  try {
    // Test the DEMO_EVENT serialization
    const DEMO_EVENT = {
      id: "demo-1",
      name: "Afrobeats Festival Lagos",
      slug: "afrobeats-festival-lagos",
      description:
        "Experience the biggest Afrobeats festival of the year featuring top Nigerian and international artists. Three days of non-stop music, food, and culture.",
      category: "Music",
      banner_url: "/images/afrobeats-festival.png",
      starts_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      ends_at: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
      venue: "Eko Convention Center",
      address: "Plot 1415, Adetokunbo Ademola St, Victoria Island",
      city: "Lagos",
      status: "published",
      is_featured: true,
      organizer_id: "org-1",
      ticket_types: [
        {
          id: "t1",
          name: "Early Bird",
          price_ngn: 25000,
          total_quantity: 100,
          reserved_quantity: 0,
          sold_quantity: 10,
          max_per_customer: 4,
          sales_start_at: null,
          sales_end_at: null,
        },
        {
          id: "t2",
          name: "Regular",
          price_ngn: 35000,
          total_quantity: 200,
          reserved_quantity: 0,
          sold_quantity: 25,
          max_per_customer: 4,
          sales_start_at: null,
          sales_end_at: null,
        },
        {
          id: "t3",
          name: "VIP",
          price_ngn: 75000,
          total_quantity: 50,
          reserved_quantity: 0,
          sold_quantity: 5,
          max_per_customer: 2,
          sales_start_at: null,
          sales_end_at: null,
        },
      ],
      organizers: {
        business_name: "DettyConnect Productions",
        contact_email: "events@dettyconnect.com",
        phone: "+234 800 123 4567",
        verification_status: "verified",
      },
    };

    console.log("DEMO_EVENT:", JSON.stringify(DEMO_EVENT, null, 2));

    // Test serialization with Seroval
    const { toCrossJSONStream } = await import("@tanstack/router-core");

    const stream = toCrossJSONStream(DEMO_EVENT, {
      refs: new Map(),
      plugins: [],
      onParse: (value) => console.log("onParse:", value),
      onDone: () => console.log("onDone"),
      onError: (error) => console.log("onError:", error),
    });

    for await (const chunk of stream) {
      console.log("chunk:", chunk);
    }
  } catch (e) {
    console.log("Error:", e.message, e.stack);
  }
}

test();
