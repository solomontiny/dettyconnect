import { neon } from "@neondatabase/serverless";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

async function fixProviderId() {
  try {
    // Update the account's providerId from "email" to "credential"
    const result =
      await sql`UPDATE account SET provider_id = 'credential' WHERE provider_id = 'email' AND user_id = '837942a2-7175-46d7-ab60-ef2980993d3e'`;
    console.log("Update result:", result);

    // Verify the update
    const accounts =
      await sql`SELECT * FROM account WHERE user_id = '837942a2-7175-46d7-ab60-ef2980993d3e'`;
    console.log("Accounts after update:", accounts);
  } catch (e) {
    console.error("Error:", e);
  }
}

fixProviderId();
