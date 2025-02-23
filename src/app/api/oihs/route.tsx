// app/api/facebook-webhook/route.ts

import { NextRequest } from 'next/server';

const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN; // Your verify token
const AIRTABLE_WEBHOOK_URL = process.env.AIRTABLE_WEBHOOK_URL; // Your Airtable webhook URL

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode && token === VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  } else {
    return new Response('Forbidden', { status: 403 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const leadData = await request.json();

    // Forward lead data to Airtable
    const response = await fetch(AIRTABLE_WEBHOOK_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadData),
    });

    if (response.ok) {
      return new Response('Received and forwarded lead data', { status: 200 });
    } else {
      console.error('Error forwarding lead data:', response.statusText);
      return new Response('Internal Server Error', { status: 500 });
    }
  } catch (error) {
    console.error('Error processing lead data:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}