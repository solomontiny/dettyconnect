import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

console.log("DB keys:", Object.keys(db));
console.log("DB._ keys:", Object.keys(db._ || {}));
console.log("DB._.schema keys:", Object.keys(db._?.schema || {}));
console.log("DB._.relations:", db._?.relations);
console.log("DB.query:", db.query ? "exists" : "undefined");
if (db.query) {
  console.log("DB.query keys:", Object.keys(db.query));
}
