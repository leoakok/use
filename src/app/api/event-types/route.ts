import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://api.cal.com/v2/event-types', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.CALCOM_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch event types');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching event types:', error);
    return NextResponse.json(
      { error: 'Failed to fetch event types' },
      { status: 500 }
    );
  }
} 