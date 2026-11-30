import { neon } from '@neondatabase/serverless';
import * as fs from 'fs';

const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  const migrationSQL = fs.readFileSync('./dettyconnect_migration.sql', 'utf-8');
  
  try {
    console.log('Executing migration as single batch...');
    await sql.unsafe(migrationSQL);
    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration error:', error.message);
  }
}

runMigration().catch(console.error);