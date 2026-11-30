import { Client } from 'pg';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function checkTables() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    const result = await client.query(`
      SELECT table_name FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('organizers', 'events', 'ticket_types', 'saved_events', 'payments', 'tickets', 'event_checkins', 'featured_events', 'platform_settings', 'audit_logs')
      ORDER BY table_name
    `);
    
    console.log('Tables found:', result.rows);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await client.end();
  }
}

checkTables().catch(console.error);