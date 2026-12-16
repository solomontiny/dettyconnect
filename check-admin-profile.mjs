import { neon } from '@neondatabase/serverless';

const DATABASE_URL = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

const sql = neon(DATABASE_URL);

async function checkAdminProfile() {
  try {
    const userId = '837942a2-7175-46d7-ab60-ef2980993d3e';
    
    // Check user_profile_map
    const mapResult = await sql`SELECT * FROM user_profile_map WHERE user_id = ${userId}`;
    console.log("User profile map:", mapResult);
    
    if (mapResult.length > 0) {
      const profileId = mapResult[0].profile_id;
      console.log("Profile ID:", profileId);
      
      // Check profile
      const profileResult = await sql`SELECT * FROM profiles WHERE id = ${profileId}`;
      console.log("Profile:", profileResult);
      
      // Check user_roles
      const rolesResult = await sql`SELECT * FROM user_roles WHERE user_id = ${profileId}`;
      console.log("User roles:", rolesResult);
    }
  } catch (e) {
    console.error("Error:", e);
  }
}

checkAdminProfile();
