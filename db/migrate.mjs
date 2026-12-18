import pg from 'pg';
import { readFile } from 'node:fs/promises';
let pool;
try {
  const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is required');
  pool = new pg.Pool({connectionString, connectionTimeoutMillis:10000, query_timeout:30000});
  await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
  console.log('Database schema ready.');
} catch (error) {
  const messages = {
    '42501': 'Database migration requires the schema owner. Run db/schema.sql with the owner connection, including inventory table grants.',
    '28P01': 'Database authentication failed. Check the configured credentials.',
    'ENOTFOUND': 'Database hostname could not be resolved.',
    'ECONNREFUSED': 'Database connection refused.'
  };
  console.error(messages[error.code] || 'Database migration failed. Check DATABASE_URL, TLS and database permissions.');
  process.exitCode = 1;
} finally {
  if (pool) await pool.end();
}
