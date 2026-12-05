#!/usr/bin/env node
/**
 * SHREEJI INFOTECH — TallyPrime Strict Read-Only Inventory Sync Bridge
 *
 * SECURITY & SAFETY GUARANTEES:
 * 1. READ-ONLY: Only ever sends <TALLYREQUEST>Export</TALLYREQUEST> XML.
 *    Never sends Import, Alter, Create, or Delete requests to TallyPrime.
 * 2. ZERO COST PRICE: Never queries $StandardCost, $ClosingRate, $OpeningRate,
 *    $LastPurchaseRate, or $ClosingValue. Only reads Standard SELLING Price & MRP.
 * 3. NICHE GROUP ALLOW-LIST (FAIL-CLOSED): Refuses to sync unless allowedGroups
 *    is explicitly configured in config.json.
 * 4. OUTBOUND-ONLY: Runs locally on the Tally PC (or private office LAN); zero inbound ports.
 * 5. HMAC-SHA256 SIGNED: Authenticates outbound pushes with secret + timestamp.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = new Set(process.argv.slice(2));
const isListGroups = args.has('--list-groups');
const isDryRun = args.has('--dry-run');
const isMockTest = args.has('--mock-dry-run');
const isDebug = args.has('--debug');

// Load .env if present (no external deps needed)
function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnv(path.join(__dirname, '.env'));

function loadConfig() {
  const localPath = path.join(__dirname, 'config.local.json');
  const defaultPath = path.join(__dirname, 'config.json');
  const chosen = fs.existsSync(localPath) ? localPath : defaultPath;
  const raw = fs.readFileSync(chosen, 'utf8');
  return JSON.parse(raw);
}

// Enforce localhost or private office LAN Tally URL (blocks public internet hosts for safety)
function isPrivateLanHost(host) {
  if (host === '127.0.0.1' || host === 'localhost' || host === '::1') return true;
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  const m172 = host.match(/^172\.(\d{1,2})\.\d{1,3}\.\d{1,3}$/);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) return true;
  return false;
}

function assertLocalTallyUrl(urlStr) {
  const parsed = new URL(urlStr);
  if (parsed.protocol !== 'http:') {
    throw new Error(`TallyPrime XML server uses local http:// (got ${parsed.protocol}).`);
  }
  if (!isPrivateLanHost(parsed.hostname)) {
    throw new Error(
      `Refusing public/non-LAN Tally URL (${parsed.hostname}). Use 127.0.0.1 on the Tally PC or a private office LAN IP (e.g. 192.168.x.x).`
    );
  }
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Decode TallyPrime response safely (supports UTF-16LE with/without BOM AND UTF-8)
function decodeTallyBuffer(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(bytes.subarray(2));
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be').decode(bytes.subarray(2));
  }
  // Heuristic: TallyPrime on Windows often sends UTF-16LE without BOM (every 2nd byte is 0x00 for ASCII XML)
  if (bytes.length >= 4 && bytes[0] === 0x3c && bytes[1] === 0x00) {
    return new TextDecoder('utf-16le').decode(bytes);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

// READ-ONLY TDL XML #1: List Stock Groups (Names + Parents ONLY)
// NOTE: TallyPrime TDL requires a space in "Stock Group"
function buildReadOnlyGroupsXml(companyName) {
  const companyTag = companyName
    ? `<SVCURRENTCOMPANY>${escapeXml(companyName)}</SVCURRENTCOMPANY>`
    : '';
  return `<ENVELOPE>
  <HEADER>
    <VERSION>1</VERSION>
    <TALLYREQUEST>Export</TALLYREQUEST>
    <TYPE>Collection</TYPE>
    <ID>ShreejiReadOnlyStockGroups</ID>
  </HEADER>
  <BODY>
    <DESC>
      <STATICVARIABLES>
        <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        ${companyTag}
      </STATICVARIABLES>
      <TDL>
        <TDLMESSAGE>
          <COLLECTION NAME="ShreejiReadOnlyStockGroups" ISMODIFY="No">
            <TYPE>Stock Group</TYPE>
            <FETCH>Name, Parent</FETCH>
          </COLLECTION>
        </TDLMESSAGE>
      </TDL>
    </DESC>
  </BODY>
</ENVELOPE>`;
}

// READ-ONLY TDL XML #2: Stock Items — STRICTLY NO COST/PURCHASE RATE FIELDS
// NOTE: TallyPrime TDL requires a space in "Stock Item"
// Fetches ONLY: Name, PartNo, MailingName, Parent (Group), ClosingBalance (Qty),
// BaseUnits, StandardPrice (Selling Price ONLY), MRPRate, HSNCode, GSTRate.
function buildReadOnlyStockItemsXml(companyName) {
  const companyTag = companyName
    ? `<SVCURRENTCOMPANY>${escapeXml(companyName)}</SVCURRENTCOMPANY>`
    : '';
  return `<ENVELOPE>
  <HEADER>
    <VERSION>1</VERSION>
    <TALLYREQUEST>Export</TALLYREQUEST>
    <TYPE>Collection</TYPE>
    <ID>ShreejiReadOnlyStockItems</ID>
  </HEADER>
  <BODY>
    <DESC>
      <STATICVARIABLES>
        <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        ${companyTag}
      </STATICVARIABLES>
      <TDL>
        <TDLMESSAGE>
          <COLLECTION NAME="ShreejiReadOnlyStockItems" ISMODIFY="No">
            <TYPE>Stock Item</TYPE>
            <FETCH>Name, PartNo, MailingName, Parent, ClosingBalance, BaseUnits, StandardPriceList.*, MRPDetails.*, GSTDetails.*, HSNDetails.*</FETCH>
            <COMPUTE>WebSellingPrice : $$StdPrice:$Name</COMPUTE>
            <COMPUTE>WebMrpRate : $$MRPRate:$Name</COMPUTE>
            <COMPUTE>WebHsnCode : $$GetItemHSNCode:$Name</COMPUTE>
            <COMPUTE>WebGstRate : $$GetItemGSTRate:$Name</COMPUTE>
          </COLLECTION>
        </TDLMESSAGE>
      </TDL>
    </DESC>
  </BODY>
</ENVELOPE>`;
}

// Verify XML is strictly read-only Export before sending to TallyPrime
function assertReadOnlyXml(xml) {
  if (!/<TALLYREQUEST>\s*Export\s*<\/TALLYREQUEST>/i.test(xml)) {
    throw new Error('SAFETY ABORT: Non-Export XML request blocked.');
  }
  if (/<TALLYREQUEST>\s*Import\s*<\/TALLYREQUEST>/i.test(xml)) {
    throw new Error('SAFETY ABORT: Import XML request is strictly forbidden.');
  }
  const forbiddenCostFields = /\b(StandardCost|ClosingRate|OpeningRate|LastPurchaseRate|ClosingValue|StandardCostList)\b/i;
  if (forbiddenCostFields.test(xml)) {
    throw new Error('SAFETY ABORT: Cost/Purchase price field detected in Tally XML query.');
  }
}

async function queryTallyReadOnly(tallyUrl, xml) {
  assertLocalTallyUrl(tallyUrl);
  assertReadOnlyXml(xml);

  const res = await fetch(tallyUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    body: xml,
    signal: AbortSignal.timeout(20000),
  });

  if (!res.ok) {
    throw new Error(`TallyPrime HTTP error ${res.status}: ${res.statusText}`);
  }
  const text = decodeTallyBuffer(await res.arrayBuffer());
  const lineError = extractTag(text, 'LINEERROR');
  if (lineError) {
    throw new Error(`TallyPrime returned error: ${lineError}`);
  }
  return text;
}

function decodeXmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]) : '';
}

function extractAllTags(block, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  const results = [];
  let m;
  while ((m = re.exec(block)) !== null) {
    results.push(decodeXmlEntities(m[1]));
  }
  return results;
}

function parseLeadingNumber(val) {
  if (!val) return 0;
  const cleaned = String(val).replace(/,/g, '').trim();
  const match = cleaned.match(/-?\d+(?:\.\d+)?/);
  if (!match) return 0;
  const num = Number(match[0]);
  return Number.isFinite(num) ? num : 0;
}

function parseStockGroupsXml(xml) {
  const groups = [];
  const seen = new Set();
  const re = /<STOCKGROUP\b([^>]*)>([\s\S]*?)<\/STOCKGROUP>/gi;
  let m;
  while ((m = re.exec(xml)) !== null) {
    const attrs = m[1] || '';
    const body = m[2] || '';
    const nameAttr = attrs.match(/\bNAME="([^"]*)"/i);
    const name = decodeXmlEntities(nameAttr ? nameAttr[1] : '') || extractTag(body, 'NAME');
    const parent = extractTag(body, 'PARENT');
    if (name && !seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      groups.push({ name, parent });
    }
  }
  return groups;
}

// Expand allowedGroups to include nested Tally sub-groups if includeSubGroups = true
function resolveAllowedGroupSet(allowedGroups, allGroups, includeSubGroups) {
  const normalizedAllowed = new Set(allowedGroups.map((g) => g.trim().toLowerCase()).filter(Boolean));
  if (!includeSubGroups || allGroups.length === 0) return normalizedAllowed;

  let changed = true;
  while (changed) {
    changed = false;
    for (const grp of allGroups) {
      const nameLc = grp.name.toLowerCase();
      const parentLc = (grp.parent || '').toLowerCase();
      if (normalizedAllowed.has(parentLc) && !normalizedAllowed.has(nameLc)) {
        normalizedAllowed.add(nameLc);
        changed = true;
      }
    }
  }
  return normalizedAllowed;
}

function parseLatestStandardSellingPrice(itemBody) {
  const computed = parseLeadingNumber(extractTag(itemBody, 'WEBSELLINGPRICE'));
  if (computed > 0) return computed;

  const listRe = /<STANDARDPRICELIST\.LIST>([\s\S]*?)<\/STANDARDPRICELIST\.LIST>/gi;
  let latestPrice = 0;
  let m;
  while ((m = listRe.exec(itemBody)) !== null) {
    const rate = parseLeadingNumber(extractTag(m[1], 'RATE'));
    if (rate > 0) latestPrice = rate;
  }
  return latestPrice;
}

function parseMrpRate(itemBody) {
  const computed = parseLeadingNumber(extractTag(itemBody, 'WEBMRPRATE'));
  if (computed > 0) return computed;

  const rates = extractAllTags(itemBody, 'MRPRATE').map(parseLeadingNumber).filter((n) => n > 0);
  return rates.length > 0 ? rates[rates.length - 1] : 0;
}

function parseHsnAndGst(itemBody) {
  let hsn = extractTag(itemBody, 'WEBHSNCODE') || extractTag(itemBody, 'HSNCODE');
  hsn = hsn.replace(/[^0-9A-Za-z]/g, '').slice(0, 12);

  let gst = parseLeadingNumber(extractTag(itemBody, 'WEBGSTRATE'));
  if (gst <= 0) {
    const gstRates = extractAllTags(itemBody, 'GSTRATE').map(parseLeadingNumber).filter((n) => n > 0 && n <= 28);
    if (gstRates.length > 0) {
      gst = Math.max(...gstRates);
    }
  }
  return { hsn: hsn || null, gst: gst > 0 && gst <= 28 ? gst : null };
}

function normalizeSku(name, partNo, skuMapping) {
  if (skuMapping && typeof skuMapping === 'object') {
    if (partNo && skuMapping[partNo]) return String(skuMapping[partNo]).trim();
    if (skuMapping[name]) return String(skuMapping[name]).trim();
  }
  if (partNo) return partNo.trim();
  return name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

// Parse TallyPrime StockItem XML into STRICTLY sanitized public-safe objects (ZERO cost price!)
function parseAndSanitizeItems(xml, allowedGroupSet, config) {
  const items = [];
  const re = /<STOCKITEM\b([^>]*)>([\s\S]*?)<\/STOCKITEM>/gi;
  let m;

  while ((m = re.exec(xml)) !== null) {
    const attrs = m[1] || '';
    const body = m[2] || '';
    const nameAttr = attrs.match(/\bNAME="([^"]*)"/i);
    const name = decodeXmlEntities(nameAttr ? nameAttr[1] : '') || extractTag(body, 'NAME');
    if (!name) continue;

    const group = extractTag(body, 'PARENT') || 'Primary';

    // Strict niche-group allow-list check
    if (!allowedGroupSet.has(group.toLowerCase())) {
      continue;
    }

    const partNo = extractTag(body, 'PARTNO') || extractTag(body, 'MAILINGNAME');
    const rawQty = parseLeadingNumber(extractTag(body, 'CLOSINGBALANCE'));
    const stockQty = Math.max(0, Math.floor(rawQty));
    const unit = extractTag(body, 'BASEUNITS') || 'Nos';

    if (!config.includeOutOfStock && stockQty <= 0) {
      continue;
    }

    const sellingPrice = config.syncSellingPrice ? parseLatestStandardSellingPrice(body) : 0;
    const mrp = config.syncSellingPrice ? parseMrpRate(body) : 0;
    const { hsn, gst } = parseHsnAndGst(body);
    const sku = normalizeSku(name, partNo, config.skuMapping);

    const safeItem = {
      sku,
      tally_name: name,
      group,
      stock_qty: stockQty,
      unit,
      selling_price: sellingPrice > 0 ? Math.round(sellingPrice) : null,
      mrp: mrp > 0 ? Math.round(mrp) : null,
      hsn_code: hsn,
      gst_rate: gst,
    };

    for (const key of Object.keys(safeItem)) {
      if (/cost|purchase|closing_rate|opening_rate/i.test(key)) {
        throw new Error(`SAFETY ABORT: Forbidden key "${key}" detected in sanitized item.`);
      }
    }

    items.push(safeItem);
  }

  return items;
}

function getMockXml() {
  const groupsXml = `<ENVELOPE><BODY><DATA><COLLECTION>
    <STOCKGROUP NAME="Online Hardware"><PARENT></PARENT></STOCKGROUP>
    <STOCKGROUP NAME="DDR4 RAM"><PARENT>Online Hardware</PARENT></STOCKGROUP>
    <STOCKGROUP NAME="NVMe SSD"><PARENT>Online Hardware</PARENT></STOCKGROUP>
    <STOCKGROUP NAME="Private Internal Spares"><PARENT></PARENT></STOCKGROUP>
  </COLLECTION></DATA></BODY></ENVELOPE>`;

  const itemsXml = `<ENVELOPE><BODY><DATA><COLLECTION>
    <STOCKITEM NAME="8GB RAM DDR4">
      <PARENT>DDR4 RAM</PARENT>
      <PARTNO>RAM-8GB-DDR4</PARTNO>
      <CLOSINGBALANCE>37 Nos</CLOSINGBALANCE>
      <BASEUNITS>Nos</BASEUNITS>
      <WEBSELLINGPRICE>4500.00/Nos</WEBSELLINGPRICE>
      <WEBMRPRATE>5500.00/Nos</WEBMRPRATE>
      <STANDARDCOST>2900.00/Nos</STANDARDCOST>
      <CLOSINGRATE>2850.00/Nos</CLOSINGRATE>
      <WEBHSNCODE>84733020</WEBHSNCODE>
      <WEBGSTRATE>18</WEBGSTRATE>
    </STOCKITEM>
    <STOCKITEM NAME="Samsung 980 PRO 1TB NVMe">
      <PARENT>NVMe SSD</PARENT>
      <PARTNO>MZ-V8P1T0BW</PARTNO>
      <CLOSINGBALANCE>19 Nos</CLOSINGBALANCE>
      <BASEUNITS>Nos</BASEUNITS>
      <WEBSELLINGPRICE>8990.00/Nos</WEBSELLINGPRICE>
      <WEBMRPRATE>11500.00/Nos</WEBMRPRATE>
      <STANDARDCOST>6400.00/Nos</STANDARDCOST>
      <WEBHSNCODE>84717020</WEBHSNCODE>
      <WEBGSTRATE>18</WEBGSTRATE>
    </STOCKITEM>
    <STOCKITEM NAME="Internal Bench Test Power Supply">
      <PARENT>Private Internal Spares</PARENT>
      <PARTNO>INT-PSU-01</PARTNO>
      <CLOSINGBALANCE>4 Nos</CLOSINGBALANCE>
      <BASEUNITS>Nos</BASEUNITS>
      <WEBSELLINGPRICE>1200.00/Nos</WEBSELLINGPRICE>
      <STANDARDCOST>750.00/Nos</STANDARDCOST>
    </STOCKITEM>
  </COLLECTION></DATA></BODY></ENVELOPE>`;

  return { groupsXml, itemsXml };
}

async function pushToCloud(endpoint, payload, secret) {
  if (!secret || secret.length < 32) {
    throw new Error('Missing or weak TALLY_SYNC_SECRET in tally-sync/.env (must be at least 32 characters).');
  }
  const timestamp = String(Date.now());
  const bodyStr = JSON.stringify(payload);
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${bodyStr}`)
    .digest('hex');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${secret}`,
      'X-Tally-Timestamp': timestamp,
      'X-Tally-Signature': signature,
    },
    body: bodyStr,
    signal: AbortSignal.timeout(20000),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Cloud sync rejected (${res.status}): ${text}`);
  }
  return JSON.parse(text);
}

async function main() {
  const config = loadConfig();

  if (isMockTest) {
    console.log('Running offline self-test (--mock-dry-run)...');
    assertReadOnlyXml(buildReadOnlyGroupsXml(config.companyName));
    assertReadOnlyXml(buildReadOnlyStockItemsXml(config.companyName));

    // Also test UTF-16LE decoding (common on TallyPrime Windows)
    const { groupsXml, itemsXml } = getMockXml();
    const utf16Buf = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(groupsXml, 'utf16le')]);
    const decodedGroupsXml = decodeTallyBuffer(utf16Buf);

    const groups = parseStockGroupsXml(decodedGroupsXml);
    const allowedSet = resolveAllowedGroupSet(['Online Hardware'], groups, true);
    const items = parseAndSanitizeItems(itemsXml, allowedSet, {
      ...config,
      syncSellingPrice: true,
    });

    const json = JSON.stringify(items);
    if (json.includes('2900') || json.includes('2850') || json.includes('6400') || json.includes('INT-PSU-01')) {
      throw new Error('SELF-TEST FAILED: Cost price or private stock group leaked!');
    }
    if (items.length !== 2) {
      throw new Error(`SELF-TEST FAILED: Expected 2 items from allowed niche sub-groups, got ${items.length}`);
    }
    console.log('SELF-TEST PASSED: UTF-16LE decode OK, zero Tally writes, zero cost-price leakage, private groups excluded.');
    console.table(items);
    return;
  }

  console.log(`Connecting to TallyPrime (READ-ONLY) at ${config.tallyUrl}...`);
  const groupsXml = await queryTallyReadOnly(config.tallyUrl, buildReadOnlyGroupsXml(config.companyName));
  const allGroups = parseStockGroupsXml(groupsXml);

  if (isDebug) {
    console.log('\n--- RAW TALLY GROUPS XML (first 800 chars) ---');
    console.log(groupsXml.slice(0, 800));
  }

  if (isListGroups) {
    console.log(`\nFound ${allGroups.length} Stock Groups in TallyPrime (read-only):`);
    if (allGroups.length > 0) {
      console.table(allGroups);
      console.log('\nCopy the exact niche group names you want online into tally-sync/config.json -> "allowedGroups".');
    } else {
      console.log('\nNo Stock Groups were returned. Quick checks:');
      console.log('1. Make sure your Company is OPEN (selected) inside TallyPrime.');
      console.log('2. If your items sit directly under "Primary" (no custom Stock Groups), put ["Primary"] in allowedGroups.');
      console.log('3. Run `node sync.mjs --list-groups --debug` to inspect TallyPrime raw XML response.');
      console.log('\nTallyPrime raw XML snippet:');
      console.log(groupsXml.slice(0, 400));
    }
    return;
  }

  if (!Array.isArray(config.allowedGroups) || config.allowedGroups.length === 0) {
    console.error('\nSYNC PAUSED (FAIL-CLOSED): "allowedGroups" in tally-sync/config.json is empty.');
    console.error('1. Double-click 1-list-groups.bat to view your exact TallyPrime Stock Group names.');
    console.error('2. Add ONLY the niche groups you want online into tally-sync/config.json -> "allowedGroups".');
    console.error('3. Double-click 2-dry-run.bat to preview the exact sanitized payload before uploading.');
    process.exit(1);
  }

  const allowedSet = resolveAllowedGroupSet(config.allowedGroups, allGroups, config.includeSubGroups !== false);
  const itemsXml = await queryTallyReadOnly(config.tallyUrl, buildReadOnlyStockItemsXml(config.companyName));
  const sanitizedItems = parseAndSanitizeItems(itemsXml, allowedSet, config);

  const payload = {
    source: 'tallyprime-readonly',
    synced_at: new Date().toISOString(),
    allowed_groups: config.allowedGroups,
    item_count: sanitizedItems.length,
    items: sanitizedItems,
  };

  if (isDryRun) {
    const outFile = path.join(__dirname, 'last-dry-run.json');
    fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`\nDRY-RUN COMPLETE (nothing uploaded). Saved preview to ${outFile}`);
    console.log(`Matched ${sanitizedItems.length} items across allowed groups: ${config.allowedGroups.join(', ')}`);
    console.table(sanitizedItems);
    return;
  }

  const secret = process.env.TALLY_SYNC_SECRET;
  const result = await pushToCloud(config.targetEndpoint, payload, secret);
  console.log(
    `SYNC COMPLETE: Pushed ${sanitizedItems.length} sanitized items (zero cost prices) at ${payload.synced_at}.`
  );
  console.log('Server response:', result);
}

main().catch((err) => {
  console.error('Tally Sync Error:', err.message);
  process.exit(1);
});
