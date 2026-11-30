import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();
  
  const res = await client.query(`
    SELECT column_name, data_type FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'profiles'
    ORDER BY ordinal_position
  `);
  console.log("profiles columns:");
  console.log(res.rows);
  
  const res2 = await client.query(`
    SELECT column_name, data_type FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'user_roles'
    ORDER BY ordinal_position
  `);
  console.log("\nuser_roles columns:");
  console.log(res2.rows);
  
  const res3 = await client.query(`
    SELECT column_name, data_type FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'user'
    ORDER BY ordinal_position
  `);
  console.log("\nuser columns:");
  console.log(res3.rows);
  
  const res4 = await client.query(`
    SELECT column_name, data_type FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'user_profile_map'
    ORDER BY ordinal_position
  `);
  console.log("\nuser_profile_map columns:");
  console.log(res4.rows);
  
  await client.end();
}

test().catch(console.error);