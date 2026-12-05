import { NextResponse } from 'next/server';
import { getTallySnapshot } from '@/lib/tally-inventory';

function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
    'Vercel-CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
  };
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(),
  });
}

export async function GET() {
  const snapshot = await getTallySnapshot();
  const headers = corsHeaders();

  if (!snapshot) {
    return NextResponse.json(
      {
        synced: false,
        synced_at: null,
        item_count: 0,
        items: [],
      },
      { status: 200, headers }
    );
  }

  const cleanedItems = snapshot.items.map((item) => ({
    ...item,
    hsn_code: item.hsn_code && /^\d{4,8}$/.test(item.hsn_code) ? item.hsn_code : null,
  }));

  return NextResponse.json(
    {
      synced: true,
      synced_at: snapshot.synced_at,
      item_count: cleanedItems.length,
      items: cleanedItems,
    },
    { status: 200, headers }
  );
}
