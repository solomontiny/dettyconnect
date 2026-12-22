import { db } from "./src/lib/db-http.js";
import { sql } from "drizzle-orm";

db.execute(sql`SELECT COUNT(*) FROM events`)
  .then((r) => {
    console.log("count:", JSON.stringify(r.rows));
  })
  .catch((e) => console.error("err:", e));
