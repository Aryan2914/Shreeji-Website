'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Category, Product } from '@/types';
import { HardwareVisual } from '@/components/HardwareVisual';
import { Filter, ArrowUpDown, ArrowRight } from 'lucide-react';

interface CategoryClientViewProps {
  category: Category;
  initialProducts: Product[];
}

export function CategoryClientView({ initialProducts }: CategoryClientViewProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [expressOnly, setExpressOnly] = useState<boolean>(false);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const availableBrands = useMemo(() => {
    const brands = new Set(initialProducts.map((p) => p.brand));
    return ['all', ...Array.from(brands)];
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    if (selectedBrand !== 'all') {
      result = result.filter((p) => p.brand === selectedBrand);
    }
    if (expressOnly) {
      result = result.filter((p) => p.is_express_eligible);
    }
    if (inStockOnly) {
      result = result.filter((p) => p.skus.some((s) => s.stock_quantity > 0));
    }
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.skus[0].selling_price - b.skus[0].selling_price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.skus[0].selling_price - a.skus[0].selling_price);
    }

    return result;
  }, [initialProducts, selectedBrand, expressOnly, inStockOnly, sortBy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <aside className="space-y-4">
        <div className="p-5 rounded-2xl bg-[#0c111d] border border-white/10 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-white/10 text-sm font-bold text-white font-display">
            <Filter className="w-4 h-4 text-[#60a5fa]" aria-hidden="true" />
            <span>Filter catalog</span>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-white mb-2">Manufacturer</legend>
            <div className="space-y-2">
              {availableBrands.map((b) => (
                <label
                  key={b}
                  className="flex items-center gap-2.5 text-xs cursor-pointer text-[#9aa7bd] hover:text-white transition-colors"
                >
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === b}
                    onChange={() => setSelectedBrand(b)}
                    className="accent-[#2563eb]"
                  />
                  <span>{b === 'all' ? 'All brands' : b}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="pt-4 border-t border-white/10 space-y-2.5">
            <legend className="text-xs font-semibold text-white mb-2">Availability</legend>
            <label className="flex items-center gap-2.5 text-xs cursor-pointer text-[#cbd5e1] hover:text-white font-medium">
              <input
                type="checkbox"
                checked={expressOnly}
                onChange={(e) => setExpressOnly(e.target.checked)}
                className="accent-[#2563eb] rounded"
              />
              <span>2-Hour Ahmedabad Express</span>
            </label>
            <label className="flex items-center gap-2.5 text-xs cursor-pointer text-[#9aa7bd] hover:text-white">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#2563eb] rounded"
              />
              <span>In-stock showroom units</span>
            </label>
          </fieldset>
        </div>
      </aside>

      <div className="lg:col-span-3 space-y-5">
        <div className="flex items-center justify-between text-xs py-3 px-4 rounded-xl bg-[#0c111d] border border-white/10">
          <span className="text-[#9aa7bd] tabular-nums">
            Showing <strong className="text-white">{filteredProducts.length}</strong> items
          </span>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#60a5fa]" aria-hidden="true" />
            <label htmlFor="category-sort" className="sr-only">Sort products</label>
            <select
              id="category-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-low' | 'price-high')}
              className="bg-[#080c15] border border-white/10 rounded-lg px-2.5 py-1 font-medium text-white cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-[#0c111d] border border-white/10">
            <p className="text-sm font-medium text-[#9aa7bd]">
              No hardware matches the active filter selection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('all');
                setExpressOnly(false);
                setInStockOnly(false);
              }}
              className="mt-3 text-xs font-semibold text-[#60a5fa] underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((p) => {
              const sku = p.skus[0];
              return (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  className="spotlight-tile group flex flex-col justify-between rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/50 overflow-hidden transition-colors"
                >
                  <div className="relative aspect-[4/3] bg-[#070b14] border-b border-white/10 overflow-hidden">
                    <HardwareVisual
                      categorySlug={p.category_slug}
                      productSlug={p.slug}
                      productName={p.name}
                      brand={p.brand}
                      sku={sku.sku}
                    />
                    {p.is_express_eligible && (
                      <span className="absolute top-3 left-3 z-10 bg-[#060911]/90 text-[#60a5fa] border border-[#60a5fa]/30 backdrop-blur-md text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md">
                        2-Hr Express
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold text-[#60a5fa]">{p.brand}</span>
                      <h3 className="font-display text-sm font-bold text-white group-hover:text-[#60a5fa] transition-colors line-clamp-2 mt-1">
                        {p.name}
                      </h3>
                      <p className="text-xs text-[#9aa7bd] line-clamp-2 leading-relaxed mt-1.5">
                        {p.short_description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 mt-4 flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-base font-semibold text-white tabular-nums">
                          ₹{sku.selling_price.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[10px] text-[#2dd4bf]">Incl. 18% GST</span>
                      </div>
                      <span className="text-xs font-medium text-[#60a5fa] inline-flex items-center gap-1">
                        Specs <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
