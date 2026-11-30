import { Client } from 'pg';
import * as fs from 'fs';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function runMigration() {
  const migrationSQL = fs.readFileSync('./dettyconnect_migration.sql', 'utf-8');
  
  try {
    await client.connect();
    console.log('Connected to database');
    
    console.log('Executing migration...');
    await client.query(migrationSQL);
    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration error:', error.message);
  } finally {
    await client.end();
  }
}

runMigration().catch(console.error);