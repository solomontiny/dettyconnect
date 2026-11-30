import { neon } from '@neondatabase/serverless';
import * as fs from 'fs';

const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  const migrationSQL = fs.readFileSync('./dettyconnect_migration.sql', 'utf-8');
  
  // Split by semicolon and execute each statement
  const statements = migrationSQL
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));
  
  for (const stmt of statements) {
    try {
      console.log(`Executing: ${stmt.substring(0, 80)}...`);
      await sql.unsafe(stmt);
      console.log('  OK');
    } catch (error) {
      console.error(`  ERROR: ${error.message}`);
      // Continue with other statements
    }
  }
  
  console.log('Migration completed');
}

runMigration().catch(console.error);