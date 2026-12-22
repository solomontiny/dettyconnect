import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

const migrationSQL = readFileSync("./dettyconnect_migration.sql", "utf-8");

// Split by statement terminator (;) but be careful with function bodies
// For simplicity, execute the whole thing as one block
try {
  console.log("Running migration...");
  await sql.unsafe(migrationSQL);
  console.log("Migration completed successfully!");
} catch (error) {
  console.error("Migration failed:", error.message);
  console.error(error);
}
