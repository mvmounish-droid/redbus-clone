import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const busId = searchParams.get('busId');

    if (!busId) {
      return NextResponse.json({ error: 'Bus ID required' }, { status: 400 });
    }

    const seats = await db.seat.findMany({
      where: { busId },
      orderBy: [{ row: 'asc' }, { col: 'asc' }],
    });

    return NextResponse.json(seats);
  } catch (error) {
    console.error('Error fetching seats:', error);
    return NextResponse.json({ error: 'Failed to fetch seats' }, { status: 500 });
  }
}