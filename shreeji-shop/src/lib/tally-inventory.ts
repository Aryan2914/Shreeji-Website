import { put, get } from '@vercel/blob';
import { z } from 'zod';
import { Product } from '@/types';

const BLOB_PATHNAME = 'tally/inventory.json';

// Strict allow-list schema: .strict() rejects ANY unknown field (e.g. cost, purchase_price, closing_rate)
export const TallyItemSchema = z
  .object({
    sku: z.string().trim().min(1).max(64),
    tally_name: z.string().trim().min(1).max(200),
    group: z.string().trim().min(1).max(120),
    stock_qty: z.number().int().min(0).max(1_000_000),
    unit: z.string().trim().min(1).max(24).default('Nos'),
    selling_price: z.number().int().positive().max(50_000_000).nullable(),
    mrp: z.number().int().positive().max(50_000_000).nullable(),
    hsn_code: z.string().trim().max(16).nullable(),
    gst_rate: z.number().min(0).max(28).nullable(),
  })
  .strict();

export const TallySyncPayloadSchema = z
  .object({
    source: z.literal('tallyprime-readonly'),
    synced_at: z.string().datetime(),
    allowed_groups: z.array(z.string().trim().min(1).max(120)).min(1).max(100),
    item_count: z.number().int().min(0).max(10_000),
    items: z.array(TallyItemSchema).max(10_000),
  })
  .strict();

export type TallyInventoryItem = z.infer<typeof TallyItemSchema>;
export type TallyInventorySnapshot = z.infer<typeof TallySyncPayloadSchema>;

export async function saveTallySnapshot(snapshot: TallyInventorySnapshot): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error('BLOB_READ_WRITE_TOKEN is not configured.');
  }

  await put(BLOB_PATHNAME, JSON.stringify(snapshot), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function getTallySnapshot(): Promise<TallyInventorySnapshot | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return null;
  }

  try {
    const result = await get(BLOB_PATHNAME, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return null;
    }

    const text = await new Response(result.stream).text();
    const parsed = TallySyncPayloadSchema.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function mergeProductsWithTally(
  products: Product[],
  snapshot: TallyInventorySnapshot | null
): Product[] {
  if (!snapshot || snapshot.items.length === 0) {
    return products;
  }

  const bySku = new Map<string, TallyInventoryItem>();
  const byName = new Map<string, TallyInventoryItem>();

  for (const item of snapshot.items) {
    bySku.set(item.sku.toLowerCase(), item);
    byName.set(item.tally_name.toLowerCase(), item);
  }

  return products.map((product) => {
    let matchedHsn = product.hsn_code;
    let matchedGst = product.gst_rate;

    const updatedSkus = product.skus.map((sku) => {
      const tally =
        bySku.get(sku.sku.toLowerCase()) ||
        byName.get(product.name.toLowerCase());

      if (!tally) return sku;

      if (tally.hsn_code) matchedHsn = tally.hsn_code;
      if (tally.gst_rate !== null) matchedGst = tally.gst_rate;

      const nextSelling = tally.selling_price ?? sku.selling_price;
      const nextRetail =
        tally.mrp && tally.mrp >= nextSelling
          ? tally.mrp
          : Math.max(sku.retail_price, nextSelling);

      const priceRatio = sku.selling_price > 0 ? nextSelling / sku.selling_price : 1;
      const updatedTiers = sku.price_tiers.map((tier, idx) => ({
        ...tier,
        price: idx === 0 ? nextSelling : Math.round(tier.price * priceRatio),
      }));

      return {
        ...sku,
        stock_quantity: tally.stock_qty,
        selling_price: nextSelling,
        retail_price: nextRetail,
        price_tiers: updatedTiers,
      };
    });

    return {
      ...product,
      hsn_code: matchedHsn,
      gst_rate: matchedGst,
      skus: updatedSkus,
    };
  });
}
