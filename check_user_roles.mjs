import { Client } from 'pg';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function checkUserRoles() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    const result = await client.query(`
      SELECT column_name, data_type FROM information_schema.columns 
      WHERE table_schema = 'public' AND table_name = 'user_roles'
      ORDER BY ordinal_position
    `);
    
    console.log('User_roles columns:');
    result.rows.forEach(row => console.log('  ', row.column_name, row.data_type));
    
    // Check row count
    const countResult = await client.query('SELECT COUNT(*) FROM public.user_roles');
    console.log('Row count:', countResult.rows[0].count);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.end();
  }
}

checkUserRoles().catch(console.error);