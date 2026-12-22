import { neon } from "@neondatabase/serverless";

const DATABASE_URL =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

async function fixAccountId() {
  try {
    // Update the account's accountId to match the userId for credential accounts
    const result =
      await sql`UPDATE account SET account_id = '837942a2-7175-46d7-ab60-ef2980993d3e' WHERE provider_id = 'credential' AND user_id = '837942a2-7175-46d7-ab60-ef2980993d3e'`;
    console.log("Update result:", result);

    // Verify the update
    const accounts =
      await sql`SELECT * FROM account WHERE user_id = '837942a2-7175-46d7-ab60-ef2980993d3e'`;
    console.log("Accounts after update:", accounts);
  } catch (e) {
    console.error("Error:", e);
  }
}

fixAccountId();
