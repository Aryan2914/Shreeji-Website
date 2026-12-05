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
  Tag,
  Building2,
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
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#ebf2fc] dark:bg-orange-950/60 text-[#1248a8] flex items-center justify-center mx-auto text-2xl">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-zinc-950 ">
          Your Shopping Cart is Empty
        </h1>
        <p className="text-sm text-zinc-600  max-w-md mx-auto">
          Explore our enterprise catalog of pure copper Cat6 networking cables, Crucial RAM, Samsung SSDs, and industrial M12 hardware.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          <span>Browse In-Stock Hardware</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-zinc-200  pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 ">
            Your Shopping Cart
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Prices include 18% GST with automated intra-state CGST (9%) + SGST (9%) breakdown.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-semibold text-zinc-400 hover:text-red-500 transition-colors"
        >
          Empty Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Line Items */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-zinc-200  bg-white  overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800">
            {items.map((item) => (
              <div key={item.sku_id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <Link
                    href={`/product/${item.product_slug}`}
                    className="text-sm font-bold text-zinc-900  hover:text-[#1248a8] transition-colors"
                  >
                    {item.product_name}
                  </Link>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-700 ">{item.variant_label}</span>
                    <span>â€¢</span>
                    <span className="font-mono">{item.sku_code}</span>
                    {item.is_express_eligible && (
                      <>
                        <span>â€¢</span>
                        <span className="text-[#1248a8] font-bold flex items-center gap-0.5">
                          <Zap className="w-3 h-3" /> Express
                        </span>
                      </>
                    )}
                  </div>
                  <div className="text-xs text-zinc-500 pt-1">
                    Unit Price: <strong>â‚¹{item.unit_price.toLocaleString('en-IN')}</strong> (incl. GST)
                  </div>
                </div>

                {/* Quantity Controls & Total */}
                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center border border-zinc-300  rounded-lg p-0.5 bg-zinc-50 ">
                    <button
                      onClick={() => updateQuantity(item.sku_id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:text-black  font-bold"
                    >
                      -
                    </button>
                    <span className="w-9 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.sku_id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:text-black  font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[90px]">
                    <span className="block text-sm font-black text-zinc-900 ">
                      â‚¹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">18% GST Incl.</span>
                  </div>

                  <button
                    onClick={() => removeItem(item.sku_id)}
                    className="text-zinc-400 hover:text-red-500 p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Method Selector */}
          <div className="p-5 rounded-2xl border border-zinc-200  bg-white  space-y-3">
            <h3 className="text-xs font-bold text-zinc-900  uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#1248a8]" />
              <span>Select Fulfillment & Delivery Mode</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label
                className={`p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'express'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  checked={deliveryMethod === 'express'}
                  onChange={() => setDeliveryMethod('express')}
                  className="hidden"
                />
                <span className="block font-bold">Ahmedabad Express (2-Hr)</span>
                <span className="block text-[11px] text-zinc-500 mt-0.5">
                  Porter Driver Dispatch ({totalAmount >= 5000 ? 'FREE' : 'â‚¹150'})
                </span>
              </label>

              <label
                className={`p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'pickup'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => setDeliveryMethod('pickup')}
                  className="hidden"
                />
                <span className="block font-bold">Showroom Counter Pickup</span>
                <span className="block text-[11px] text-zinc-500 mt-0.5">Navrangpura, C.G. Road (FREE)</span>
              </label>

              <label
                className={`p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'standard'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  checked={deliveryMethod === 'standard'}
                  onChange={() => setDeliveryMethod('standard')}
                  className="hidden"
                />
                <span className="block font-bold">Standard Insured Surface</span>
                <span className="block text-[11px] text-zinc-500 mt-0.5">All Gujarat (1-2 Days, FREE)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Tax Invoice Breakdown */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl border border-zinc-200  bg-white  space-y-4">
            <h3 className="text-sm font-bold text-zinc-900  uppercase tracking-wider pb-3 border-b border-zinc-100 ">
              Tax Invoice Order Summary
            </h3>

            <div className="space-y-2.5 text-xs text-zinc-600 ">
              <div className="flex justify-between">
                <span>Taxable Subtotal (Excl. GST):</span>
                <span className="font-mono font-medium text-zinc-900 ">
                  â‚¹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>Central GST (CGST 9.0%):</span>
                <span className="font-mono font-medium">
                  +â‚¹{cgstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>State GST (SGST 9.0% Gujarat):</span>
                <span className="font-mono font-medium">
                  +â‚¹{sgstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery & Fulfillment:</span>
                <span className="font-mono font-medium text-zinc-900 ">
                  {deliveryCharge === 0 ? 'FREE' : `â‚¹${deliveryCharge.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200  flex items-baseline justify-between">
              <div>
                <span className="block text-sm font-bold text-zinc-900 ">Final Amount Payable</span>
                <span className="text-[10px] text-zinc-400">Inclusive of all taxes & charges</span>
              </div>
              <span className="text-2xl font-black text-zinc-950 ">
                â‚¹{finalPayable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <Link
              href={`/checkout?delivery=${deliveryMethod}`}
              className="w-full bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-colors shadow-md shadow-orange-600/20 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-[11px] text-zinc-500 space-y-1.5 pt-2 text-center">
              <p className="flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified 256-Bit SSL Razorpay Gateway</span>
              </p>
              <p>Downloadable GST Invoice generated instantly upon order confirmation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
