import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

/**
 * GET /api/db-health
 * Runs a lightweight query against Neon and returns the server timestamp.
 * Used to prove the DATABASE_URL connection is wired correctly.
 */
export async function GET() {
  try {
    const [row] = await sql`SELECT now() AS ts`;
    return NextResponse.json({ status: 'ok', db_time: (row as { ts: string }).ts });
  } catch (err) {
    return NextResponse.json(
      { status: 'error', message: (err as Error).message },
      { status: 500 },
    );
  }
}
