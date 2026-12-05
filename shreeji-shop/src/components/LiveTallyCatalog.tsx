'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TallyInventoryItem } from '@/lib/tally-inventory';
import { Search, MessageCircle, FileSpreadsheet, PackageCheck } from 'lucide-react';

interface LiveTallyCatalogProps {
  items: TallyInventoryItem[];
  syncedAt?: string | null;
  compact?: boolean;
}

const GROUP_LABELS: Record<string, string> = {
  'LED/LCD': 'Monitors & Displays',
  CONNECTORS: 'Connectors',
  'HARD DISK': 'SSDs & Hard Drives',
  CABELS: 'Cables',
  PRINTER: 'Printers',
  RAM: 'Memory (RAM)',
  ROUTER: 'Routers',
  LAPTOP: 'Laptops',
  SWITCHES: 'Network Switches',
  'PEN DRIVE': 'Pen Drives',
  PROCESSOR: 'Processors',
  'MOTHER BOARD': 'Motherboards',
  UPS: 'UPS & Power',
  AIO: 'All-in-One PCs',
  DESKTOP: 'Desktops',
  SERVER: 'Servers',
  BATTREY: 'Batteries',
  'TV TUNNER': 'TV Tuners',
  '(KEYBOARD + MOUSE )': 'Keyboard & Mouse',
};

function formatGroupLabel(group: string): string {
  if (GROUP_LABELS[group]) return GROUP_LABELS[group];
  return group
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getGroupStudioImage(group: string, name: string): string {
  const grp = group.trim().toUpperCase();
  const n = name.toLowerCase();

  // Exact Tally Stock Group match FIRST (prevents e.g. "MOTHERBOARD ... DDR4" matching RAM)
  if (grp === 'MOTHER BOARD') return '/images/motherboard-dark.jpg';
  if (grp === 'PROCESSOR') return '/images/processor-dark.jpg';
  if (grp === 'LED/LCD') return '/images/monitor-dark.jpg';
  if (grp === 'LAPTOP') return '/images/laptop-dark.jpg';
  if (grp === 'PRINTER') return '/images/printer-dark.jpg';
  if (grp === 'ROUTER') return '/images/router-dark.jpg';
  if (grp === 'SWITCHES') return '/images/poe-switch-dark.jpg';
  if (grp === 'CABELS') return '/images/cat6-roll-dark.jpg';
  if (grp === 'CONNECTORS') return n.includes('m12') ? '/images/m12-cable-dark.jpg' : '/images/connectors-dark.jpg';
  if (grp === 'RAM') return '/images/ram-ddr4-dark.jpg';
  if (grp === 'PEN DRIVE') return '/images/pendrive-dark.jpg';
  if (grp === 'UPS') return '/images/ups-dark.jpg';
  if (grp === 'AIO') return '/images/aio-dark.jpg';
  if (grp === 'DESKTOP') return '/images/desktop-dark.jpg';
  if (grp === 'SERVER') return '/images/enterprise-rack.jpg';
  if (grp === 'HARD DISK') {
    if (n.includes('nvme') || n.includes('m.2')) return '/images/ssd-nvme-dark.jpg';
    if (n.includes('ssd')) return '/images/ssd-sata-dark.jpg';
    return '/images/hdd-dark.jpg';
  }

  if (n.includes('motherboard')) return '/images/motherboard-dark.jpg';
  if (n.includes('processor') || n.includes('ryzen') || n.includes('core i')) return '/images/processor-dark.jpg';
  if (n.includes('monitor') || n.includes('led') || n.includes('lcd')) return '/images/monitor-dark.jpg';
  if (n.includes('laptop')) return '/images/laptop-dark.jpg';
  if (n.includes('printer')) return '/images/printer-dark.jpg';
  if (n.includes('router')) return '/images/router-dark.jpg';
  if (n.includes('switch')) return '/images/poe-switch-dark.jpg';
  if (n.includes('nvme') || n.includes('m.2')) return '/images/ssd-nvme-dark.jpg';
  if (n.includes('ssd')) return '/images/ssd-sata-dark.jpg';
  if (n.includes('hdd') || n.includes('hard disk')) return '/images/hdd-dark.jpg';
  if (n.includes('ram') || n.includes('ddr')) return '/images/ram-ddr4-dark.jpg';
  if (n.includes('ups')) return '/images/ups-dark.jpg';
  if (n.includes('pen drive') || n.includes('usb')) return '/images/pendrive-dark.jpg';
  if (n.includes('cable')) return '/images/cat6-roll-dark.jpg';
  return '/images/hardware-macro.jpg';
}

export function LiveTallyCatalog({ items, compact = false }: LiveTallyCatalogProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(compact ? 12 : 24);

  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.group, (counts.get(item.group) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => ({ name, label: formatGroupLabel(name) }));
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedGroup !== 'ALL' && item.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.tally_name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        formatGroupLabel(item.group).toLowerCase().includes(q) ||
        (item.hsn_code && item.hsn_code.toLowerCase().includes(q))
      );
    });
  }, [items, selectedGroup, query]);

  if (items.length === 0) {
    return null;
  }

  const shown = filtered.slice(0, visibleCount);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2dd4bf] bg-[#2dd4bf]/10 border border-[#2dd4bf]/25 px-2.5 py-1 rounded-md mb-3">
            <PackageCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>READY FOR SAME-DAY DISPATCH</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
            Ready-to-Ship Hardware Catalog
          </h2>
          <p className="text-xs text-[#9aa7bd] mt-1">
            Genuine sealed-box IT hardware available at our Ahmedabad showroom with 18% GST invoicing.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#60a5fa] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(compact ? 12 : 24);
            }}
            placeholder="Search monitors, RAM, SSDs, routers…"
            aria-label="Search hardware catalog"
            className="w-full bg-[#0c111d] border border-white/15 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-[#6c7a93] focus:outline-none focus:border-[#60a5fa]"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setSelectedGroup('ALL');
            setVisibleCount(compact ? 12 : 24);
          }}
          className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            selectedGroup === 'ALL'
              ? 'bg-[#2563eb] border-[#60a5fa] text-white'
              : 'bg-[#0c111d] border-white/10 text-[#9aa7bd] hover:text-white'
          }`}
        >
          All Products
        </button>
        {groups.map((grp) => (
          <button
            key={grp.name}
            type="button"
            onClick={() => {
              setSelectedGroup(grp.name);
              setVisibleCount(compact ? 12 : 24);
            }}
            className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              selectedGroup === grp.name
                ? 'bg-[#2563eb] border-[#60a5fa] text-white'
                : 'bg-[#0c111d] border-white/10 text-[#9aa7bd] hover:text-white'
            }`}
          >
            {grp.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {shown.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-[#0c111d] border border-white/10 text-xs text-[#9aa7bd]">
          No products matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {shown.map((item) => {
            const imgSrc = getGroupStudioImage(item.group, item.tally_name);
            const groupLabel = formatGroupLabel(item.group);
            const waText = encodeURIComponent(
              `Hi Shreeji Infotech, please share best GST quote for: ${item.tally_name} (${groupLabel})`
            );
            return (
              <article
                key={`${item.sku}-${item.tally_name}`}
                className="spotlight-tile group flex flex-col rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/45 overflow-hidden transition-colors"
              >
                <div className="relative aspect-[4/3] bg-[#070b14] border-b border-white/10 overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt={item.tally_name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d17]/85 via-transparent to-[#060911]/25 pointer-events-none" />
                  <span className="absolute top-3 left-3 bg-[#060911]/85 text-[#60a5fa] border border-[#60a5fa]/30 backdrop-blur-md text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md">
                    {groupLabel}
                  </span>
                  <span
                    className={`absolute bottom-3 right-3 bg-[#060911]/85 border backdrop-blur-md font-mono text-[10px] px-2 py-0.5 rounded-md ${
                      item.stock_qty > 0
                        ? 'text-[#2dd4bf] border-[#2dd4bf]/30'
                        : 'text-red-400 border-red-400/30'
                    }`}
                  >
                    {item.stock_qty > 0 ? 'In Stock' : 'On Order'}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#9aa7bd]">
                    <span className="truncate">{item.sku}</span>
                    {item.hsn_code && /^\d{4,8}$/.test(item.hsn_code) && (
                      <span>HSN {item.hsn_code}</span>
                    )}
                  </div>
                  <h3 className="font-display text-sm font-bold text-white mt-1.5 line-clamp-2 leading-snug">
                    {item.tally_name}
                  </h3>

                  <div className="mt-auto pt-4">
                    {item.selling_price ? (
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-lg font-semibold text-white tabular-nums">
                          ₹{item.selling_price.toLocaleString('en-IN')}
                        </span>
                        {item.mrp && item.mrp > item.selling_price && (
                          <span className="font-mono text-xs text-[#6c7a93] line-through tabular-nums">
                            ₹{item.mrp.toLocaleString('en-IN')}
                          </span>
                        )}
                        <span className="text-[10px] font-medium text-[#2dd4bf] ml-auto">
                          {item.gst_rate ? `${item.gst_rate}% GST` : 'GST Bill'}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#60a5fa]">Instant B2B Rate</span>
                        <span className="text-[10px] font-mono text-[#2dd4bf]">
                          {item.gst_rate ? `${item.gst_rate}% GST` : 'GST Invoice'}
                        </span>
                      </div>
                    )}

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <a
                        href={`https://wa.me/919377704344?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold py-2 px-2.5 rounded-xl text-[11px] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <Link
                        href={`/request-quote?product=${encodeURIComponent(item.tally_name)}&sku=${encodeURIComponent(item.sku)}&qty=1`}
                        className="inline-flex items-center justify-center gap-1.5 bg-white/6 hover:bg-white/12 text-white font-semibold py-2 px-2.5 rounded-xl text-[11px] border border-white/10 transition-colors"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-[#60a5fa]" />
                        <span>RFQ</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {filtered.length > visibleCount && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 24)}
            className="px-6 py-2.5 rounded-xl bg-white/6 hover:bg-white/12 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Load more products ({filtered.length - visibleCount} more)
          </button>
        </div>
      )}
    </section>
  );
}
