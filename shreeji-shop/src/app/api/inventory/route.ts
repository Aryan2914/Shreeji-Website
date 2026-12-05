import { NextRequest, NextResponse } from 'next/server';
import { getTallySnapshot } from '@/lib/tally-inventory';

const ALLOWED_ORIGINS = new Set([
  'https://shreejiinfo.in',
  'https://www.shreejiinfo.in',
  'https://shop.shreejiinfo.in',
  'https://shreeji-shop-mu.vercel.app',
  'https://si-web-c452c.web.app',
  'http://localhost:3000',
  'http://127.0.0.1:5500',
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    Vary: 'Origin',
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request.headers.get('origin')),
  });
}

export async function GET(request: NextRequest) {
  const snapshot = await getTallySnapshot();
  const headers = corsHeaders(request.headers.get('origin'));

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
