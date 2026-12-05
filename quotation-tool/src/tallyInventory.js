const TALLY_INVENTORY_ENDPOINT =
  import.meta.env.VITE_TALLY_INVENTORY_URL ||
  'https://shreeji-shop-mu.vercel.app/api/inventory';

const CACHE_KEY = 'shreeji_tally_inventory_cache_v1';
const CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes

export function mapTallyGroupToCategory(group = '') {
  const g = String(group).toLowerCase();
  if (
    g.includes('laptop') ||
    g.includes('desktop') ||
    g.includes('aio') ||
    g.includes('ram') ||
    g.includes('hard disk') ||
    g.includes('processor') ||
    g.includes('mother') ||
    g.includes('led') ||
    g.includes('lcd') ||
    g.includes('pen drive') ||
    g.includes('ups') ||
    g.includes('smps') ||
    g.includes('cabinet')
  ) {
    return 'laptop-desktop';
  }
  if (g.includes('cabel') || g.includes('cable') || g.includes('connector') || g.includes('switch') || g.includes('router') || g.includes('server')) {
    return 'networking';
  }
  if (g.includes('camera') || g.includes('dvr')) {
    return 'cctv';
  }
  if (g.includes('printer') || g.includes('scanner') || g.includes('toner')) {
    return 'printer';
  }
  if (g.includes('software') || g.includes('anti virus')) {
    return 'software';
  }
  return 'other';
}

export function mapTallyUnit(unit = '') {
  const u = String(unit).trim().toLowerCase();
  if (u === 'nos' || u === 'no' || u === 'number') return 'nos';
  if (u === 'pcs' || u === 'pc') return 'pcs';
  if (u === 'set' || u === 'sets') return 'set';
  if (u === 'box' || u === 'boxes') return 'box';
  if (u === 'mtr' || u === 'meter' || u === 'meters') return 'mtr';
  return 'nos';
}

export function mapTallyItemToQuoteLine(tallyItem) {
  const validHsn =
    tallyItem.hsn_code && /^\d{4,8}$/.test(String(tallyItem.hsn_code))
      ? String(tallyItem.hsn_code)
      : '';

  return {
    name: tallyItem.tally_name,
    description: `Stock Group: ${tallyItem.group} · SKU: ${tallyItem.sku}${
      tallyItem.gst_rate ? ` · ${tallyItem.gst_rate}% GST` : ''
    }`,
    category: mapTallyGroupToCategory(tallyItem.group),
    quantity: 1,
    price: tallyItem.selling_price > 0 ? tallyItem.selling_price : 0,
    unit: mapTallyUnit(tallyItem.unit),
    hsnCode: validHsn,
    tallySku: tallyItem.sku,
    tallyStockLevel: tallyItem.stock_level || (tallyItem.in_stock === false ? 'out' : 'available'),
    tallyUnit: tallyItem.unit || 'NOS',
    tallyGstRate: tallyItem.gst_rate || null,
  };
}

export async function fetchLiveTallyInventory(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS && Array.isArray(parsed.data?.items)) {
          return parsed.data;
        }
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }

  const res = await fetch(TALLY_INVENTORY_ENDPOINT, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Inventory API returned HTTP ${res.status}`);
  }

  const data = await res.json();
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), data }));
  } catch {
    // Ignore quota errors
  }
  return data;
}
