'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ArrowRight, X, FileSpreadsheet, Layers, PackageCheck } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/lib/catalog';
import type { TallyInventoryItem } from '@/lib/tally-inventory';

type SearchResult = {
  type: 'product' | 'category' | 'tally';
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
};

export function CommandSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [tallyItems, setTallyItems] = useState<TallyInventoryItem[]>([]);
  const tallyLoadedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      if (!tallyLoadedRef.current) {
        tallyLoadedRef.current = true;
        fetch('/api/inventory')
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data?.synced && Array.isArray(data.items)) {
              setTallyItems(data.items);
            }
          })
          .catch(() => {
            tallyLoadedRef.current = false;
          });
      }
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();

    const matchedProducts = PRODUCTS.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q) ||
        p.skus.some((s) => s.sku.toLowerCase().includes(q))
      );
    }).slice(0, q ? 4 : 5);

    const matchedTally = q
      ? tallyItems
          .filter(
            (item) =>
              item.tally_name.toLowerCase().includes(q) ||
              item.sku.toLowerCase().includes(q) ||
              item.group.toLowerCase().includes(q)
          )
          .slice(0, 8)
      : [];

    const matchedCategories = CATEGORIES.filter((c) => {
      if (!q) return false;
      return c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    }).slice(0, 3);

    return [
      ...matchedProducts.map((p) => ({
        type: 'product' as const,
        title: p.name,
        subtitle: `${p.brand} · ₹${p.skus[0].selling_price.toLocaleString('en-IN')} · ${p.skus[0].sku}`,
        href: `/product/${p.slug}`,
      })),
      ...matchedTally.map((item) => ({
        type: 'tally' as const,
        title: item.tally_name,
        subtitle: `${item.group} · ${item.stock_qty} ${item.unit} in stock${
          item.selling_price ? ` · ₹${item.selling_price.toLocaleString('en-IN')}` : ' · Instant GST Quote'
        }`,
        badge: 'LIVE STOCK',
        href: `/request-quote?product=${encodeURIComponent(item.tally_name)}&sku=${encodeURIComponent(item.sku)}&qty=1`,
      })),
      ...matchedCategories.map((c) => ({
        type: 'category' as const,
        title: c.name,
        subtitle: `${c.product_count} SKUs in catalog`,
        href: `/category/${c.slug}`,
      })),
    ];
  }, [query, tallyItems]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && results[selectedIdx]) {
      e.preventDefault();
      navigate(results[selectedIdx].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden md:flex flex-1 max-w-md items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#0d1322] border border-white/10 hover:border-[#60a5fa]/50 text-xs text-[#9aa7bd] transition-colors cursor-pointer"
        aria-label="Open quick hardware command search"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" aria-hidden="true" />
          <span className="truncate">Search live warehouse stock, RAM, SSD, Cat6, LED…</span>
        </span>
        <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-[#cbd5e1] border border-white/10 shrink-0">
          Ctrl K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Hardware command search"
              className="w-full max-w-xl rounded-2xl bg-[#0c111d] border border-white/15 shadow-2xl overflow-hidden text-[#f4f7fb]"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search className="w-4 h-4 text-[#60a5fa] shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIdx(0);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={`Search catalog${tallyItems.length > 0 ? ` + ${tallyItems.length} live Tally items` : ''} (e.g. DDR5, Acer, 512 GB SSD)…`}
                  className="flex-1 bg-transparent text-sm text-white placeholder-[#6c7a93] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-md text-[#9aa7bd] hover:text-white hover:bg-white/10 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 ? (
                  <div className="py-10 text-center text-xs text-[#9aa7bd]">
                    No hardware matched “{query}”. Try searching for DDR5, Acer, Cat6, SSD, or Router.
                  </div>
                ) : (
                  <ul className="space-y-1">
                    {results.map((item, idx) => (
                      <li key={`${item.type}-${item.title}-${idx}`}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIdx(idx)}
                          onClick={() => navigate(item.href)}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                            idx === selectedIdx ? 'bg-[#2563eb]/20 text-white' : 'text-[#cbd5e1] hover:bg-white/5'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="block text-sm font-medium truncate">{item.title}</span>
                              {item.badge && (
                                <span className="shrink-0 font-mono text-[9px] font-semibold px-1.5 py-0.5 rounded bg-[#2dd4bf]/15 text-[#2dd4bf] border border-[#2dd4bf]/30">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <span className="block font-mono text-[11px] text-[#9aa7bd] truncate mt-0.5">
                              {item.subtitle}
                            </span>
                          </div>
                          {item.type === 'category' ? (
                            <Layers className="w-4 h-4 text-[#60a5fa] shrink-0" aria-hidden="true" />
                          ) : item.type === 'tally' ? (
                            <PackageCheck className="w-4 h-4 text-[#2dd4bf] shrink-0" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="w-4 h-4 text-[#60a5fa] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-white/10 bg-[#080c15] flex items-center justify-between gap-3 text-[11px] text-[#6c7a93]">
                <button
                  type="button"
                  onClick={() => navigate('/live-stock')}
                  className="inline-flex items-center gap-1.5 text-[#2dd4bf] hover:text-white font-medium cursor-pointer"
                >
                  <PackageCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Browse all {tallyItems.length > 0 ? tallyItems.length : ''} live stock</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/request-quote')}
                  className="inline-flex items-center gap-1 text-[#60a5fa] hover:text-white font-medium cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                  Submit custom BOM
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
