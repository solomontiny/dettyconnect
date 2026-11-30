import { Client } from 'pg';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function checkProfilesData() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    const countResult = await client.query('SELECT COUNT(*) FROM public.profiles');
    console.log('Profiles row count:', countResult.rows[0].count);
    
    const sampleResult = await client.query('SELECT * FROM public.profiles LIMIT 5');
    console.log('Sample profiles:', sampleResult.rows);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.end();
  }
}

checkProfilesData().catch(console.error);