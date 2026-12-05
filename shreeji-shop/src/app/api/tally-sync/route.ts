import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { saveTallySnapshot, TallySyncPayloadSchema } from '@/lib/tally-inventory';
import { checkRateLimit } from '@/lib/rate-limit';

const MAX_BODY_BYTES = 8 * 1024 * 1024; // 8 MB cap for large multi-group catalogs
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000; // 5-minute replay protection window

function timingSafeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rl = checkRateLimit(`tally-sync:${ip}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many sync attempts' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  const secret = process.env.TALLY_SYNC_SECRET;
  if (!secret || secret.length < 32) {
    return NextResponse.json(
      { error: 'Sync endpoint is not configured on the server.' },
      { status: 503 }
    );
  }

  // 1. Verify Bearer secret using constant-time comparison
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !timingSafeEquals(token, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 2. Verify replay-protection timestamp (±5 min)
  const timestamp = request.headers.get('x-tally-timestamp') || '';
  const signature = request.headers.get('x-tally-signature') || '';
  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() - tsNum) > MAX_CLOCK_SKEW_MS) {
    return NextResponse.json({ error: 'Expired or invalid sync timestamp' }, { status: 401 });
  }

  // 3. Enforce body size cap & verify HMAC-SHA256 signature over `${timestamp}.${rawBody}`
  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  if (!signature || !timingSafeEquals(signature, expectedSig)) {
    return NextResponse.json({ error: 'Invalid HMAC signature' }, { status: 401 });
  }

  // 4. Parse & strictly validate payload (rejects any unknown/cost/purchase keys!)
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Malformed JSON body' }, { status: 400 });
  }

  const validation = TallySyncPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    return NextResponse.json(
      {
        error: 'Validation failed (strict allow-list enforced; cost/unknown fields are rejected).',
        issues: validation.error.issues.slice(0, 10),
      },
      { status: 400 }
    );
  }

  // 5. Persist sanitized snapshot to private Mumbai Vercel Blob & revalidate storefront
  await saveTallySnapshot(validation.data);

  revalidatePath('/');
  revalidatePath('/live-stock');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/product/[slug]', 'page');

  return NextResponse.json(
    {
      ok: true,
      synced_at: validation.data.synced_at,
      item_count: validation.data.items.length,
      groups: validation.data.allowed_groups,
    },
    { status: 200 }
  );
}
