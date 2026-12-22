import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./drizzle/schema.ts";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);
const db = drizzle(sql, { schema });

console.log("db._.schema.user:", db._?.schema?.user);
console.log("db._.schema.user.relations:", db._?.schema?.user?.relations);
console.log("db._.fullSchema.user:", db._?.fullSchema?.user);
console.log("db._.fullSchema.user.relations:", db._?.fullSchema?.user?.relations);

// Check if the query model works
console.log("db.query.user:", db.query?.user ? "exists" : "undefined");
console.log("db.query.account:", db.query?.account ? "exists" : "undefined");

// Check relation keys
function buildRelationKeysByModel(relationRegistry) {
  const relationKeysByModel = new Map();
  for (const [model, tableMetadata] of Object.entries(relationRegistry ?? {})) {
    if (!tableMetadata.relations) continue;
    relationKeysByModel.set(model, new Set(Object.keys(tableMetadata.relations)));
  }
  return relationKeysByModel;
}

const relationKeys = buildRelationKeysByModel(db._?.schema);
console.log("Relation keys from db._.schema:", relationKeys);

const relationKeys2 = buildRelationKeysByModel(db._?.fullSchema);
console.log("Relation keys from db._.fullSchema:", relationKeys2);
