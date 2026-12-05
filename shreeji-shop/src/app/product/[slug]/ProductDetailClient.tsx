'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product, ProductSku } from '@/types';
import { ExpressBadge } from '@/components/ExpressBadge';
import { TierPricingTable } from '@/components/TierPricingTable';
import { HardwareVisual } from '@/components/HardwareVisual';
import { useCart } from '@/lib/cart-context';
import {
  ShoppingBag,
  Zap,
  ShieldCheck,
  Check,
  FileText,
  ArrowRight,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedSku, setSelectedSku] = useState<ProductSku>(product.skus[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);

  const getEffectiveUnitPrice = (): number => {
    if (!selectedSku.price_tiers || selectedSku.price_tiers.length === 0) {
      return selectedSku.selling_price;
    }
    const matching = [...selectedSku.price_tiers]
      .sort((a, b) => b.min_quantity - a.min_quantity)
      .filter((tier) => quantity >= tier.min_quantity);

    return matching.length > 0 ? matching[0].price : selectedSku.selling_price;
  };

  const effectivePrice = getEffectiveUnitPrice();
  const totalPrice = effectivePrice * quantity;
  const availableStock = selectedSku.stock_quantity - selectedSku.reserved_quantity;

  const handleAddToCart = () => {
    addItem(product, selectedSku, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3000);
  };

  return (
    <div className="space-y-12 pb-24 md:pb-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#9aa7bd]">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category_slug}`} className="hover:text-white transition-colors">
          {product.category_name}
        </Link>
        <span>/</span>
        <span className="text-white font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Top Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Dark Studio Showcase */}
        <div className="lg:col-span-6 space-y-4">
          <div className="group aspect-[4/3] rounded-2xl bg-[#070b14] border border-white/10 relative overflow-hidden shadow-2xl">
            {product.is_express_eligible && (
              <div className="absolute top-4 left-4 z-20">
                <ExpressBadge compact />
              </div>
            )}
            <HardwareVisual
              categorySlug={product.category_slug}
              productSlug={product.slug}
              productName={product.name}
              brand={product.brand}
              sku={selectedSku.sku}
              priority
            />
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-[#0c111d] border border-white/10">
              <ShieldCheck className="w-5 h-5 text-[#2dd4bf] mx-auto mb-1.5" />
              <span className="block text-[11px] font-bold text-white">100% Genuine</span>
              <span className="text-[10px] text-[#9aa7bd]">Direct OEM stock</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0c111d] border border-white/10">
              <Zap className="w-5 h-5 text-[#60a5fa] mx-auto mb-1.5" />
              <span className="block text-[11px] font-bold text-white">Porter Express</span>
              <span className="text-[10px] text-[#9aa7bd]">2-Hr Delivery</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0c111d] border border-white/10">
              <FileText className="w-5 h-5 text-[#60a5fa] mx-auto mb-1.5" />
              <span className="block text-[11px] font-bold text-white">GST Invoice</span>
              <span className="text-[10px] text-[#9aa7bd]">18% Input credit</span>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Variants, Pricing, Quantity & CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#60a5fa] bg-[#2563eb]/15 px-2.5 py-0.5 rounded-md border border-[#60a5fa]/30">
                {product.brand}
              </span>
              <span className="text-xs text-[#9aa7bd] font-mono">
                HSN: {product.hsn_code}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em] leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-[#9aa7bd] mt-2.5 leading-relaxed">
              {product.short_description}
            </p>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-[#0c111d] border border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-3xl font-bold text-white tabular-nums">
                ₹{effectivePrice.toLocaleString('en-IN')}
              </span>
              {selectedSku.retail_price > effectivePrice && (
                <span className="font-mono text-sm text-[#6c7a93] line-through tabular-nums">
                  ₹{selectedSku.retail_price.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-xs font-semibold text-[#2dd4bf] bg-[#2dd4bf]/10 px-2.5 py-0.5 rounded-md border border-[#2dd4bf]/25">
                18% GST Included
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9aa7bd] pt-1">
              <span>
                Selected SKU: <strong className="font-mono text-white">{selectedSku.sku}</strong>
              </span>
              <span>
                Warranty: <strong className="text-white">{product.warranty}</strong>
              </span>
            </div>
          </div>

          {/* Variant Selector */}
          {product.skus.length > 1 && (
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                Select Variant / Specification
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {product.skus.map((sku) => {
                  const isSelected = sku.id === selectedSku.id;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      onClick={() => setSelectedSku(sku)}
                      className={`p-3 text-left rounded-xl border text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#60a5fa] bg-[#2563eb]/20 text-white font-bold ring-1 ring-[#60a5fa]/40'
                          : 'border-white/10 hover:border-white/25 bg-[#0c111d] text-[#cbd5e1]'
                      }`}
                    >
                      <span className="block font-medium truncate">{sku.variant_label}</span>
                      <span className="block font-mono text-[11px] text-[#9aa7bd] mt-1">
                        ₹{sku.selling_price.toLocaleString('en-IN')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tier Pricing Visualizer */}
          <TierPricingTable
            tiers={selectedSku.price_tiers}
            retailPrice={selectedSku.retail_price}
            currentQuantity={quantity}
          />

          {/* Stock Availability */}
          <div className="flex items-center justify-between text-xs font-semibold py-2.5 px-3.5 rounded-xl bg-[#0c111d] border border-white/10">
            <span className="text-[#9aa7bd]">Inventory Status:</span>
            {availableStock > 0 ? (
              <span className="text-[#2dd4bf] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
                {availableStock} Units Ready in Navrangpura Showroom
              </span>
            ) : (
              <span className="text-red-400">Out of Stock (Available on 24h backorder)</span>
            )}
          </div>

          {/* Quantity Stepper and Actions */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-white/15 rounded-xl bg-[#080c15] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 flex items-center justify-center text-[#9aa7bd] hover:text-white font-bold text-sm cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  aria-label="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center text-sm font-mono font-bold text-white bg-transparent border-0 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 flex items-center justify-center text-[#9aa7bd] hover:text-white font-bold text-sm cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={availableStock <= 0}
                className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] disabled:bg-white/10 disabled:text-[#6c7a93] text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-colors shadow-lg shadow-[#2563eb]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add {quantity} to Cart (₹{totalPrice.toLocaleString('en-IN')})</span>
              </button>
            </div>

            {addedNotice && (
              <div className="p-3 rounded-xl bg-[#2dd4bf]/10 text-[#2dd4bf] text-xs font-semibold flex items-center justify-between border border-[#2dd4bf]/25">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Added to your cart with live tier discount!
                </span>
                <Link href="/cart" className="underline font-bold text-white">View Cart</Link>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <Link
                href={`/request-quote?product=${encodeURIComponent(product.name)}&sku=${selectedSku.sku}&qty=${quantity}`}
                className="text-xs font-semibold text-[#9aa7bd] hover:text-[#60a5fa] flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" /> Need 50+ units? Request custom enterprise RFQ
              </Link>
            </div>
          </div>

          {/* Ahmedabad Express 2-Hour Delivery Pincode Checker */}
          <ExpressBadge />
        </div>
      </div>

      {/* Technical Specifications Table */}
      <div className="pt-8 border-t border-white/10 space-y-6">
        <h2 className="font-display text-xl font-bold text-white">
          Technical Specifications &amp; Compliances
        </h2>

        <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0c111d]">
          <div className="divide-y divide-white/8 text-xs">
            <div className="grid grid-cols-3 p-3.5 bg-[#080c15] font-semibold text-[#9aa7bd]">
              <span>Specification Parameter</span>
              <span className="col-span-2">Engineering Value</span>
            </div>
            {product.attributes.map((attr) => (
              <div key={attr.key} className="grid grid-cols-3 p-3.5 hover:bg-white/4 transition-colors">
                <span className="font-medium text-[#9aa7bd]">{attr.label}</span>
                <span className="col-span-2 font-semibold text-white">
                  {attr.value} {attr.unit || ''}
                </span>
              </div>
            ))}
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-[#9aa7bd]">HSN Classification</span>
              <span className="col-span-2 font-mono text-white">{product.hsn_code}</span>
            </div>
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-[#9aa7bd]">GST Tax Bracket</span>
              <span className="col-span-2 text-white">{product.gst_rate}% (CGST 9% + SGST 9%)</span>
            </div>
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-[#9aa7bd]">Warranty Term</span>
              <span className="col-span-2 text-white">{product.warranty}</span>
            </div>
          </div>
        </div>

        {/* Detailed Long Description */}
        <div className="p-6 rounded-2xl bg-[#0c111d] border border-white/10 space-y-3">
          <h3 className="font-display text-sm font-bold text-white">Product Overview &amp; Features</h3>
          <div
            className="text-xs text-[#9aa7bd] leading-relaxed space-y-2 [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-4"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Related Infrastructure in {product.category_name}
            </h2>
            <Link
              href={`/category/${product.category_slug}`}
              className="text-xs font-bold text-[#60a5fa] hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>View all in category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/product/${rel.slug}`}
                className="group p-4 rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/45 transition-colors flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-[#60a5fa] uppercase">{rel.brand}</span>
                  <h4 className="font-display text-xs font-bold text-white group-hover:text-[#60a5fa] transition-colors line-clamp-2 mt-1">
                    {rel.name}
                  </h4>
                </div>
                <div className="pt-2.5 border-t border-white/10 flex items-baseline justify-between text-xs">
                  <span className="font-mono font-bold text-white">
                    ₹{rel.skus[0].selling_price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-[#2dd4bf] font-mono">18% GST Incl.</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Add-to-Cart Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#060911]/95 backdrop-blur-xl border-t border-white/10 p-3.5 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] text-[#9aa7bd] font-medium">
            Total ({quantity} unit{quantity > 1 ? 's' : ''})
          </div>
          <div className="font-mono text-base font-bold text-white">
            ₹{totalPrice.toLocaleString('en-IN')}
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={availableStock <= 0}
          className="bg-[#2563eb] hover:bg-[#1d4ed8] disabled:bg-white/10 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-[#2563eb]/30 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
