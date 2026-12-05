import { NextRequest, NextResponse } from 'next/server';
import { getTallySnapshot } from '@/lib/tally-inventory';
import { checkRateLimit } from '@/lib/rate-limit';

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

export async function GET(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rl = checkRateLimit(`inv:${ip}`, 120, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { ...corsHeaders(), 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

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

  // SECURITY: Strip exact warehouse stock_qty from public API to prevent competitor sales-velocity tracking.
  // Expose only boolean `in_stock` and coarse `stock_level` ('available' | 'low' | 'out').
  const publicItems = snapshot.items.map((item) => ({
    sku: item.sku,
    tally_name: item.tally_name,
    group: item.group,
    unit: item.unit,
    in_stock: item.stock_qty > 0,
    stock_level: item.stock_qty <= 0 ? 'out' : item.stock_qty <= 2 ? 'low' : 'available',
    selling_price: item.selling_price,
    mrp: item.mrp,
    hsn_code: item.hsn_code && /^\d{4,8}$/.test(item.hsn_code) ? item.hsn_code : null,
    gst_rate: item.gst_rate,
  }));

  return NextResponse.json(
    {
      synced: true,
      synced_at: snapshot.synced_at,
      item_count: publicItems.length,
      items: publicItems,
    },
    { status: 200, headers }
  );
}
