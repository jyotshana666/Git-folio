import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

/**
 * Neon serverless SQL client.
 * Uses the pooled DATABASE_URL — correct for Next.js API routes and
 * serverless/edge functions where persistent TCP connections aren't possible.
 *
 * Usage:
 *   import { sql } from '@/lib/db';
 *   const rows = await sql`SELECT now()`;
 */
export const sql = neon(process.env.DATABASE_URL);
