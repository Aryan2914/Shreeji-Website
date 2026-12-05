'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    cgstAmount,
    sgstAmount,
    totalAmount,
  } = useCart();

  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'pickup' | 'standard'>('express');

  const deliveryCharge = deliveryMethod === 'express' ? (totalAmount >= 5000 ? 0 : 150) : 0;
  const finalPayable = totalAmount + deliveryCharge;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#2563eb]/15 border border-[#60a5fa]/30 text-[#60a5fa] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
          Your Shopping Cart is Empty
        </h1>
        <p className="text-sm text-[#9aa7bd] max-w-md mx-auto leading-relaxed">
          Explore our enterprise catalog of pure copper Cat6 networking cables, Crucial RAM, Samsung SSDs, and industrial M12 hardware.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-[#2563eb]/25"
        >
          <span>Browse In-Stock Hardware</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
            Your Shopping Cart
          </h1>
          <p className="text-xs text-[#9aa7bd] mt-1">
            Prices include 18% GST with automated intra-state CGST (9%) + SGST (9%) breakdown.
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-[#9aa7bd] hover:text-red-400 transition-colors cursor-pointer"
        >
          Empty Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Line Items */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl border border-white/10 bg-[#0c111d] overflow-hidden divide-y divide-white/8">
            {items.map((item) => (
              <div key={item.sku_id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <Link
                    href={`/product/${item.product_slug}`}
                    className="font-display text-sm font-bold text-white hover:text-[#60a5fa] transition-colors"
                  >
                    {item.product_name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9aa7bd]">
                    <span className="font-medium text-[#cbd5e1]">{item.variant_label}</span>
                    <span>·</span>
                    <span className="font-mono">{item.sku_code}</span>
                    {item.is_express_eligible && (
                      <>
                        <span>·</span>
                        <span className="text-[#60a5fa] font-semibold flex items-center gap-0.5">
                          <Zap className="w-3 h-3" /> Express
                        </span>
                      </>
                    )}
                  </div>
                  <div className="text-xs text-[#9aa7bd] pt-1">
                    Unit Price: <strong className="font-mono text-white">₹{item.unit_price.toLocaleString('en-IN')}</strong> (incl. GST)
                  </div>
                </div>

                <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center border border-white/15 rounded-lg p-0.5 bg-[#080c15]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.sku_id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-[#9aa7bd] hover:text-white font-bold cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-9 text-center font-mono text-xs font-bold text-white">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.sku_id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-[#9aa7bd] hover:text-white font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[96px]">
                    <span className="block font-mono text-sm font-bold text-white tabular-nums">
                      ₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-[#2dd4bf] font-mono">18% GST Incl.</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.sku_id)}
                    className="text-[#9aa7bd] hover:text-red-400 p-1 cursor-pointer transition-colors"
                    title="Remove item"
                    aria-label={`Remove ${item.product_name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Method Selector */}
          <div className="p-5 rounded-2xl border border-white/10 bg-[#0c111d] space-y-3.5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#60a5fa]" />
              <span>Select Fulfillment &amp; Delivery Mode</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                {
                  id: 'express' as const,
                  title: 'Ahmedabad Express (2-Hr)',
                  sub: `Porter Driver Dispatch (${totalAmount >= 5000 ? 'FREE' : '₹150'})`,
                },
                {
                  id: 'pickup' as const,
                  title: 'Showroom Counter Pickup',
                  sub: 'Maninagar, Jawahar Chowk (FREE)',
                },
                {
                  id: 'standard' as const,
                  title: 'Standard Insured Surface',
                  sub: 'All Gujarat (1–2 Days, FREE)',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    deliveryMethod === opt.id
                      ? 'border-[#60a5fa] bg-[#2563eb]/20 text-white'
                      : 'border-white/10 bg-[#080c15] text-[#cbd5e1] hover:border-white/25'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === opt.id}
                    onChange={() => setDeliveryMethod(opt.id)}
                    className="hidden"
                  />
                  <span className="block font-bold text-white">{opt.title}</span>
                  <span className="block text-[11px] text-[#9aa7bd] mt-1">{opt.sub}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0c111d] space-y-4">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-white/10">
              Tax Invoice Order Summary
            </h3>

            <div className="space-y-2.5 text-xs text-[#9aa7bd]">
              <div className="flex justify-between">
                <span>Taxable Subtotal (Excl. GST):</span>
                <span className="font-mono font-medium text-white tabular-nums">
                  ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-[#2dd4bf]">
                <span>Central GST (CGST 9.0%):</span>
                <span className="font-mono font-medium tabular-nums">
                  +₹{cgstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-[#2dd4bf]">
                <span>State GST (SGST 9.0% Gujarat):</span>
                <span className="font-mono font-medium tabular-nums">
                  +₹{sgstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery &amp; Fulfillment:</span>
                <span className="font-mono font-medium text-white">
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
              <div>
                <span className="block text-sm font-bold text-white">Final Amount Payable</span>
                <span className="text-[10px] text-[#9aa7bd]">Inclusive of all taxes &amp; charges</span>
              </div>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                ₹{finalPayable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <Link
              href={`/checkout?delivery=${deliveryMethod}`}
              className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-colors shadow-lg shadow-[#2563eb]/25 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-[11px] text-[#9aa7bd] space-y-1.5 pt-2 text-center">
              <p className="flex items-center justify-center gap-1.5 text-[#cbd5e1]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2dd4bf]" />
                <span>Verified Stock Confirmation &amp; UPI / NEFT Settlement</span>
              </p>
              <p>Proforma estimate generated immediately; official GST Tax Invoice issued from TallyPrime upon dispatch.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
