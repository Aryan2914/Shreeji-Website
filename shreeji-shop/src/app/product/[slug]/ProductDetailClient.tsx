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
  Building2,
  FileText,
  Clock,
  ArrowRight,
  Package,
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

  // Compute live price for selected quantity based on tier matrix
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
    <div className="space-y-12 pb-20 md:pb-0">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category_slug}`} className="hover:text-zinc-900 dark:hover:text-white">
          {product.category_name}
        </Link>
        <span>/</span>
        <span className="text-zinc-900  font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Top Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image showcase */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-2xl bg-[#eef1f6] border border-[#e2e6ec] p-6 flex items-center justify-center relative overflow-hidden">
            {product.is_express_eligible && (
              <div className="absolute top-4 left-4 z-10">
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
            <div className="p-3 rounded-xl bg-white  border border-zinc-200 ">
              <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
              <span className="block text-[11px] font-bold text-zinc-900 ">100% Genuine</span>
              <span className="text-[10px] text-zinc-500">Direct OEM stock</span>
            </div>
            <div className="p-3 rounded-xl bg-white  border border-zinc-200 ">
              <Zap className="w-5 h-5 text-[#1248a8] mx-auto mb-1" />
              <span className="block text-[11px] font-bold text-zinc-900 ">Porter Express</span>
              <span className="text-[10px] text-zinc-500">2-Hr Delivery</span>
            </div>
            <div className="p-3 rounded-xl bg-white  border border-zinc-200 ">
              <FileText className="w-5 h-5 text-blue-500 mx-auto mb-1" />
              <span className="block text-[11px] font-bold text-zinc-900 ">GST Invoice</span>
              <span className="text-[10px] text-zinc-500">18% Input credit</span>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Variants, Pricing, Quantity & CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1248a8] bg-[#ebf2fc] dark:bg-orange-950/60 px-2.5 py-0.5 rounded-full border border-[#c6daf7] dark:border-orange-800">
                {product.brand}
              </span>
              <span className="text-xs text-zinc-400 font-mono">
                HSN: {product.hsn_code}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950  leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-zinc-600  mt-2 leading-relaxed">
              {product.short_description}
            </p>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-zinc-50  border border-zinc-200/80  space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-zinc-950 ">
                â‚¹{effectivePrice.toLocaleString('en-IN')}
              </span>
              {selectedSku.retail_price > effectivePrice && (
                <span className="text-sm text-zinc-400 line-through">
                  â‚¹{selectedSku.retail_price.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                18% GST Included
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
              <span>Selected SKU: <strong className="font-mono text-zinc-800 ">{selectedSku.sku}</strong></span>
              <span>
                Warranty: <strong className="text-zinc-800 ">{product.warranty}</strong>
              </span>
            </div>
          </div>

          {/* Variant Selector */}
          {product.skus.length > 1 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 ">
                Select Variant / Specification:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {product.skus.map((sku) => {
                  const isSelected = sku.id === selectedSku.id;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      onClick={() => setSelectedSku(sku)}
                      className={`p-3 text-left rounded-xl border text-xs transition-colors ${
                        isSelected
                          ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold ring-2 ring-[#1248a8]/20'
                          : 'border-zinc-200  hover:border-zinc-300 dark:hover:border-zinc-700 bg-white  text-zinc-700 '
                      }`}
                    >
                      <span className="block font-medium truncate">{sku.variant_label}</span>
                      <span className="block font-mono text-[11px] text-zinc-500 mt-1">â‚¹{sku.selling_price}</span>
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
          <div className="flex items-center justify-between text-xs font-semibold py-2 px-3 rounded-lg bg-white  border border-zinc-200 ">
            <span className="text-zinc-600 ">Inventory Status:</span>
            {availableStock > 0 ? (
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                {availableStock} Units Ready in Navrangpura Showroom
              </span>
            ) : (
              <span className="text-red-500">Out of Stock (Available on 24h backorder)</span>
            )}
          </div>

          {/* Quantity Stepper and Actions */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-zinc-300  rounded-xl bg-white  p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-black  font-bold text-sm"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center text-sm font-bold bg-transparent border-0 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-black  font-bold text-sm"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={availableStock <= 0}
                className="flex-1 bg-[#1248a8] hover:bg-[#0d3b8e] disabled:bg-zinc-300 text-white font-bold py-3 px-6 rounded-xl text-sm transition-colors shadow-md shadow-orange-600/20 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add {quantity} to Cart (â‚¹{totalPrice.toLocaleString('en-IN')})</span>
              </button>
            </div>

            {addedNotice && (
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center justify-between border border-emerald-200">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Added to your cart with live tier discount!
                </span>
                <Link href="/cart" className="underline font-bold">View Cart</Link>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <Link
                href={`/request-quote?product=${encodeURIComponent(product.name)}&sku=${selectedSku.sku}&qty=${quantity}`}
                className="text-xs font-semibold text-zinc-600  hover:text-[#1248a8] flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" /> Need 50+ units? Request custom enterprise RFQ
              </Link>
            </div>
          </div>

          {/* Ahmedabad Express 2-Hour Delivery Pincode Checker */}
          <ExpressBadge />
        </div>
      </div>

      {/* â”€â”€ TECHNICAL SPECIFICATIONS TABLE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="pt-8 border-t border-zinc-200  space-y-6">
        <h2 className="text-xl font-bold text-zinc-950 ">
          Technical Specifications & Compliances
        </h2>

        <div className="rounded-2xl border border-zinc-200  overflow-hidden bg-white ">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
            <div className="grid grid-cols-3 p-3.5 bg-zinc-50/50 /30 font-semibold text-zinc-500">
              <span>Specification Parameter</span>
              <span className="col-span-2">Engineering Value</span>
            </div>
            {product.attributes.map((attr) => (
              <div key={attr.key} className="grid grid-cols-3 p-3.5 hover:bg-zinc-50/30 dark:hover:bg-zinc-800/20">
                <span className="font-medium text-zinc-600 ">{attr.label}</span>
                <span className="col-span-2 font-semibold text-zinc-900 ">
                  {attr.value} {attr.unit || ''}
                </span>
              </div>
            ))}
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-zinc-600 ">HSN Classification</span>
              <span className="col-span-2 font-mono text-zinc-900 ">{product.hsn_code}</span>
            </div>
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-zinc-600 ">GST Tax Bracket</span>
              <span className="col-span-2 text-zinc-900 ">{product.gst_rate}% (CGST 9% + SGST 9%)</span>
            </div>
            <div className="grid grid-cols-3 p-3.5">
              <span className="font-medium text-zinc-600 ">Warranty Term</span>
              <span className="col-span-2 text-zinc-900 ">{product.warranty}</span>
            </div>
          </div>
        </div>

        {/* Detailed Long Description */}
        <div className="p-6 rounded-2xl bg-white  border border-zinc-200  space-y-3">
          <h3 className="text-sm font-bold text-zinc-900 ">Product Overview & Features</h3>
          <div
            className="text-xs text-zinc-600  leading-relaxed space-y-2"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>
      </div>

      {/* â”€â”€ RELATED PRODUCTS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-zinc-200  space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-950 ">
              Related Infrastructure in {product.category_name}
            </h2>
            <Link
              href={`/category/${product.category_slug}`}
              className="text-xs font-bold text-[#1248a8] flex items-center gap-1"
            >
              <span>View all in category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/product/${rel.slug}`}
                className="group p-4 rounded-2xl bg-white  border border-zinc-200/80  hover:border-[#1248a8]/40 transition-colors flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-[#1248a8] uppercase">{rel.brand}</span>
                  <h4 className="text-xs font-bold text-zinc-900  group-hover:text-[#1248a8] transition-colors line-clamp-2 mt-0.5">
                    {rel.name}
                  </h4>
                </div>
                <div className="pt-2 border-t border-zinc-100  flex items-baseline justify-between text-xs">
                  <span className="font-bold text-zinc-900 ">â‚¹{rel.skus[0].selling_price}</span>
                  <span className="text-[10px] text-zinc-400 font-mono">18% GST Incl.</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Add-to-Cart Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 /95 backdrop-blur-md border-t border-zinc-200  p-3.5 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] text-zinc-500 font-medium">Total ({quantity} unit{quantity > 1 ? 's' : ''})</div>
          <div className="text-base font-black text-zinc-900 ">
            â‚¹{totalPrice.toLocaleString('en-IN')}
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={availableStock <= 0}
          className="bg-[#1248a8] hover:bg-[#0d3b8e] disabled:bg-zinc-300 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-orange-600/30"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
