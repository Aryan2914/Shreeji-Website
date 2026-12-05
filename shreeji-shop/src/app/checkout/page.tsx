'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import {
  ShieldCheck,
  Zap,
  Building2,
  Check,
  CreditCard,
  MapPin,
  Lock,
  ArrowRight,
  FileText,
} from 'lucide-react';

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialDelivery = searchParams.get('delivery') || 'express';

  const { items, subtotal, cgstAmount, sgstAmount, totalAmount, clearCart } = useCart();
  const { user } = useAuth();

  // Address inputs
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [state, setState] = useState('Gujarat');
  const [pincode, setPincode] = useState('380009');
  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'pickup' | 'standard'>(
    initialDelivery as any
  );

  // Business GSTIN
  const [needGstInvoice, setNeedGstInvoice] = useState(user?.account_type === 'business');
  const [companyName, setCompanyName] = useState(user?.business_name || '');
  const [gstin, setGstin] = useState(user?.gstin || '');

  const [isProcessing, setIsProcessing] = useState(false);

  const deliveryFee = deliveryMethod === 'express' ? (totalAmount >= 5000 ? 0 : 150) : 0;
  const finalPayable = totalAmount + deliveryFee;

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
        invoice_number: `SI/24-25/${randomSeq}`,
        status: deliveryMethod === 'express' ? 'porter_assigned' : 'processing',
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
        payment_method: 'Razorpay UPI/NetBanking',
      };

      localStorage.setItem(`order_${generatedOrderNumber}`, JSON.stringify(orderData));
      clearCart();
      setIsProcessing(false);
      router.push(`/track/${generatedOrderNumber}`);
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-zinc-950 ">Your Cart is Empty</h1>
        <p className="text-xs text-zinc-500">Add products to your cart before proceeding to checkout.</p>
        <button
          onClick={() => router.push('/')}
          className="bg-[#1248a8] text-white font-bold py-2.5 px-6 rounded-xl text-xs"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 ">
          Secure Order Checkout
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Direct dispatch from Shreeji Infotech Navrangpura Warehouse with 18% GST Input Credit invoice.
        </p>
      </div>

      <form onSubmit={handlePay} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Delivery & Billing Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Shipping Address */}
          <div className="p-6 rounded-2xl border border-zinc-200  bg-white  space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900  flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1248a8]" />
              <span>1. Contact & Delivery Destination</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Recipient Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aryan Patel"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Mobile Number (for Delivery Driver OTP) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9825012345"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-zinc-700  mb-1">
                  Street Address, Unit / Office Floor *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="402, Titanium City Center, Prahlad Nagar"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Ahmedabad Pincode *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full font-mono bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs"
                />
              </div>
            </div>
          </div>

          {/* B2B GST Tax Invoice Option */}
          <div className="p-6 rounded-2xl border border-zinc-200  bg-white  space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900  flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#1248a8]" />
                <span>2. B2B Company GST Tax Invoice</span>
              </h2>
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-zinc-700 ">
                <input
                  type="checkbox"
                  checked={needGstInvoice}
                  onChange={(e) => setNeedGstInvoice(e.target.checked)}
                  className="rounded text-[#1248a8] focus:ring-[#1248a8]"
                />
                <span>Include Company GSTIN</span>
              </label>
            </div>

            {needGstInvoice ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                <div>
                  <label className="block font-semibold text-zinc-700  mb-1">
                    Company Registered Legal Name *
                  </label>
                  <input
                    type="text"
                    required={needGstInvoice}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Tech Solutions Gujarat Pvt Ltd"
                    className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-700  mb-1">
                    Buyer GSTIN (15 Digits) *
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    required={needGstInvoice}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="24AAACT1234F1Z1"
                    className="w-full font-mono uppercase bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-500">
                Will be issued as standard retail invoice to individual recipient. Check the box above if claiming 18% Input Tax Credit for your firm.
              </p>
            )}
          </div>

          {/* Fulfillment Method */}
          <div className="p-6 rounded-2xl border border-zinc-200  bg-white  space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900  flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#1248a8]" />
              <span>3. Dispatch & Fulfillment Selection</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label
                className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'express'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMode"
                  checked={deliveryMethod === 'express'}
                  onChange={() => setDeliveryMethod('express')}
                  className="hidden"
                />
                <span className="block font-bold">Porter 2-Hour Express</span>
                <span className="block text-[11px] text-zinc-500 mt-1">
                  Guaranteed same-day Porter driver delivery
                </span>
                <span className="block text-xs font-bold text-[#1248a8] mt-2">
                  {totalAmount >= 5000 ? 'FREE EXPRESS' : 'â‚¹150 Charge'}
                </span>
              </label>

              <label
                className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'pickup'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMode"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => setDeliveryMethod('pickup')}
                  className="hidden"
                />
                <span className="block font-bold">Counter Pickup</span>
                <span className="block text-[11px] text-zinc-500 mt-1">
                  C.G. Road Navrangpura Showroom
                </span>
                <span className="block text-xs font-bold text-emerald-600 mt-2">
                  FREE (Instant)
                </span>
              </label>

              <label
                className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                  deliveryMethod === 'standard'
                    ? 'border-[#1248a8] bg-[#ebf2fc]/60 dark:bg-orange-950/30 text-orange-900 dark:text-orange-200 font-bold'
                    : 'border-zinc-200 '
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMode"
                  checked={deliveryMethod === 'standard'}
                  onChange={() => setDeliveryMethod('standard')}
                  className="hidden"
                />
                <span className="block font-bold">Standard Insured Courier</span>
                <span className="block text-[11px] text-zinc-500 mt-1">
                  Dispatched via surface express (1-2 days)
                </span>
                <span className="block text-xs font-bold text-emerald-600 mt-2">
                  FREE
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Razorpay Trigger */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl border border-zinc-200  bg-white  space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900  pb-3 border-b border-zinc-100 ">
              Order Breakdown ({items.length} items)
            </h3>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-1 text-xs">
              {items.map((i) => (
                <div key={i.sku_id} className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-zinc-800  block truncate max-w-[180px]">
                      {i.product_name}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {i.variant_label} Ã— {i.quantity}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-zinc-900 ">
                    â‚¹{(i.unit_price * i.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-100  pt-3 space-y-2 text-xs text-zinc-600 ">
              <div className="flex justify-between">
                <span>Taxable Subtotal (Excl. GST):</span>
                <span className="font-mono font-medium text-zinc-900 ">
                  â‚¹{subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>Central GST (CGST 9%):</span>
                <span className="font-mono font-medium">+â‚¹{cgstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>State GST (SGST 9% Gujarat):</span>
                <span className="font-mono font-medium">+â‚¹{sgstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span className="font-mono font-medium text-zinc-900 ">
                  {deliveryFee === 0 ? 'FREE' : `â‚¹${deliveryFee.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="border-t border-zinc-200  pt-3 flex justify-between items-baseline">
              <div>
                <span className="block text-sm font-bold text-zinc-900 ">Total Amount</span>
                <span className="text-[10px] text-zinc-400">Inclusive of all taxes</span>
              </div>
              <span className="text-2xl font-black text-zinc-950 ">
                â‚¹{finalPayable.toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-colors shadow-lg  flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>{isProcessing ? 'Connecting Razorpay Gateway...' : `Pay â‚¹${finalPayable.toFixed(2)} via Razorpay`}</span>
            </button>

            <div className="text-[11px] text-zinc-400 space-y-1 text-center pt-2">
              <p className="flex items-center justify-center gap-1 font-semibold text-zinc-600 ">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>UPI â€¢ Credit/Debit Cards â€¢ NetBanking â€¢ Corporate Cards</span>
              </p>
              <p>Instant GST tax invoice generated & available for download immediately.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-xs text-zinc-500">Loading checkout...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
