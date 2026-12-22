import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

// Call the adapter factory with the database
const adapterFactory = drizzleAdapter(db, { provider: "pg", schema });
console.log("Adapter factory:", typeof adapterFactory);

// Try calling it
const adapter = adapterFactory();
console.log("Adapter:", adapter);
console.log("Adapter keys:", adapter ? Object.keys(adapter) : "null");
