'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import {
  Zap,
  Building2,
  CreditCard,
  MapPin,
  Lock,
} from 'lucide-react';

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDelivery = searchParams.get('delivery') || 'express';

  const { items, subtotal, cgstAmount, sgstAmount, totalAmount, clearCart } = useCart();
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [state] = useState('Gujarat');
  const [pincode, setPincode] = useState('380008');
  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'pickup' | 'standard'>(
    (initialDelivery === 'pickup' || initialDelivery === 'standard' ? initialDelivery : 'express')
  );

  const [needGstInvoice, setNeedGstInvoice] = useState(user?.account_type === 'business');
  const [companyName, setCompanyName] = useState(user?.business_name || '');
  const [gstin, setGstin] = useState(user?.gstin || '');

  const [isProcessing, setIsProcessing] = useState(false);

  const deliveryFee = deliveryMethod === 'express' ? (totalAmount >= 5000 ? 0 : 150) : 0;
  const finalPayable = totalAmount + deliveryFee;

  const inputClass =
    'w-full bg-[#080c15] border border-white/15 rounded-xl p-2.5 text-xs text-white placeholder-[#6c7a93] focus:outline-none focus:border-[#60a5fa] transition-colors';

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const now = new Date();
    const dateStr = now.toISOString().slice(2, 10).replace(/-/g, '');
    const randomSeq = String(Math.floor(1000 + Math.random() * 9000));
    const generatedOrderNumber = `SI-${dateStr}-${randomSeq}`;

    setTimeout(() => {
      const orderData = {
        order_number: generatedOrderNumber,
        invoice_number: `SI/25-26/${randomSeq}`,
        status: 'pending_verification',
        created_at: new Date().toISOString(),
        items,
        subtotal,
        cgst_amount: cgstAmount,
        sgst_amount: sgstAmount,
        delivery_charge: deliveryFee,
        total_amount: finalPayable,
        delivery_method: deliveryMethod,
        customer_name: name,
        customer_phone: phone,
        address: `${addressLine1}, ${city}, ${state} ${pincode}`,
        company_name: needGstInvoice ? companyName : null,
        gstin: needGstInvoice ? gstin : null,
        payment_method: 'Pending Verified Payment Link / UPI',
      };

      localStorage.setItem(`order_${generatedOrderNumber}`, JSON.stringify(orderData));
      clearCart();
      setIsProcessing(false);
      router.push(`/track/${generatedOrderNumber}`);
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-extrabold text-white">Your Cart is Empty</h1>
        <p className="text-xs text-[#9aa7bd]">Add products to your cart before proceeding to checkout.</p>
        <button
          type="button"
          onClick={() => router.push('/')}
          className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2.5 px-6 rounded-xl text-xs cursor-pointer transition-colors"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
          Proforma Order Request
        </h1>
        <p className="text-xs text-[#9aa7bd] mt-1">
          Direct dispatch from Shreeji Infotech Maninagar Showroom with official 18% GST Tax Invoice issued from TallyPrime upon dispatch.
        </p>
      </div>

      <form onSubmit={handlePay} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Shipping Address */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0c111d] space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#60a5fa]" />
              <span>1. Contact &amp; Delivery Destination</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aryan Patel"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Mobile Number (for Delivery Driver OTP) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 93777 04344"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Street Address, Unit / Office Floor *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="402, Titanium City Center, Prahlad Nagar"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">Ahmedabad Pincode *</label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>
          </div>

          {/* B2B GST Tax Invoice Option */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0c111d] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#60a5fa]" />
                <span>2. B2B Company GST Tax Invoice</span>
              </h2>
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#cbd5e1]">
                <input
                  type="checkbox"
                  checked={needGstInvoice}
                  onChange={(e) => setNeedGstInvoice(e.target.checked)}
                  className="accent-[#2563eb] rounded"
                />
                <span>Include Company GSTIN</span>
              </label>
            </div>

            {needGstInvoice ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                <div>
                  <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                    Company Registered Legal Name *
                  </label>
                  <input
                    type="text"
                    required={needGstInvoice}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Tech Solutions Gujarat Pvt Ltd"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                    Buyer GSTIN (15 Digits) *
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    required={needGstInvoice}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="24AAACT1234F1Z1"
                    className={`${inputClass} font-mono uppercase`}
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#9aa7bd]">
                Will be issued as standard retail invoice to individual recipient. Check the box above if claiming 18% Input Tax Credit for your firm.
              </p>
            )}
          </div>

          {/* Fulfillment Method */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0c111d] space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#60a5fa]" />
              <span>3. Dispatch &amp; Fulfillment Selection</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                {
                  id: 'express' as const,
                  title: 'Ahmedabad Express Dispatch',
                  sub: 'Same-day Porter delivery (Mon–Sat 10:00–19:00 IST, subject to stock)',
                  badge: totalAmount >= 5000 ? 'FREE EXPRESS' : '₹150 Charge',
                  badgeColor: 'text-[#60a5fa]',
                },
                {
                  id: 'pickup' as const,
                  title: 'Counter Pickup',
                  sub: 'Sakar Complex, Maninagar Showroom (380008)',
                  badge: 'FREE (Walk-In)',
                  badgeColor: 'text-[#2dd4bf]',
                },
                {
                  id: 'standard' as const,
                  title: 'Standard Insured Courier',
                  sub: 'Dispatched via surface express (1–2 days)',
                  badge: 'FREE',
                  badgeColor: 'text-[#2dd4bf]',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                    deliveryMethod === opt.id
                      ? 'border-[#60a5fa] bg-[#2563eb]/20 text-white'
                      : 'border-white/10 bg-[#080c15] text-[#cbd5e1] hover:border-white/25'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMode"
                    checked={deliveryMethod === opt.id}
                    onChange={() => setDeliveryMethod(opt.id)}
                    className="hidden"
                  />
                  <span className="block font-bold text-white">{opt.title}</span>
                  <span className="block text-[11px] text-[#9aa7bd] mt-1">{opt.sub}</span>
                  <span className={`block font-mono text-xs font-bold mt-2 ${opt.badgeColor}`}>
                    {opt.badge}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl border border-white/10 bg-[#0c111d] space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white pb-3 border-b border-white/10">
              Order Breakdown ({items.length} items)
            </h3>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-1 text-xs">
              {items.map((i) => (
                <div key={i.sku_id} className="flex justify-between items-start gap-2">
                  <div>
                    <span className="font-bold text-white block truncate max-w-[190px]">
                      {i.product_name}
                    </span>
                    <span className="text-[10px] text-[#9aa7bd]">
                      {i.variant_label} × {i.quantity}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-white tabular-nums">
                    ₹{(i.unit_price * i.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-3 space-y-2 text-xs text-[#9aa7bd]">
              <div className="flex justify-between">
                <span>Taxable Subtotal (Excl. GST):</span>
                <span className="font-mono font-medium text-white tabular-nums">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#2dd4bf]">
                <span>Central GST (CGST 9%):</span>
                <span className="font-mono font-medium tabular-nums">+₹{cgstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#2dd4bf]">
                <span>State GST (SGST 9% Gujarat):</span>
                <span className="font-mono font-medium tabular-nums">+₹{sgstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span className="font-mono font-medium text-white">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 flex justify-between items-baseline">
              <div>
                <span className="block text-sm font-bold text-white">Total Amount</span>
                <span className="text-[10px] text-[#9aa7bd]">Inclusive of all taxes</span>
              </div>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                ₹{finalPayable.toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-colors shadow-lg shadow-[#2563eb]/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>{isProcessing ? 'Generating Proforma Order Request…' : `Submit Order Request (₹${finalPayable.toFixed(2)} Est.)`}</span>
            </button>

            <div className="text-[11px] text-[#9aa7bd] space-y-1 text-center pt-2">
              <p className="flex items-center justify-center gap-1.5 font-semibold text-[#cbd5e1]">
                <Lock className="w-3.5 h-3.5 text-[#2dd4bf]" />
                <span>No Online Charge Yet · Stock &amp; Payment Verified by Sales Desk</span>
              </p>
              <p>Our sales team confirms stock and shares a verified UPI/NEFT payment link. Official GST Tax Invoice is issued from TallyPrime upon dispatch. By submitting, you agree to our <a href="/terms" className="text-[#60a5fa] underline">Terms</a> &amp; <a href="/privacy" className="text-[#60a5fa] underline">Privacy Policy</a>.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-xs text-[#9aa7bd]">Loading checkout…</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
