'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  FileSpreadsheet,
  CheckCircle2,
  Building2,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';

function RequestQuoteForm() {
  const searchParams = useSearchParams();
  const preProduct = searchParams.get('product') || '';
  const preSku = searchParams.get('sku') || '';
  const preQty = searchParams.get('qty') || '50';

  const [companyName, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectTitle, setProjectTitle] = useState(
    preProduct ? `Bulk procurement for ${preProduct}` : ''
  );
  const [details, setDetails] = useState(
    preProduct
      ? `Requesting enterprise quote for SKU ${preSku} (Quantity: ${preQty} units). Please share OEM authorization and best wholesale tier 3 pricing.`
      : ''
  );

  const [submitted, setSubmitted] = useState(false);
  const [quoteRef, setQuoteRef] = useState('');

  const inputClass =
    'w-full bg-[#080c15] border border-white/15 rounded-xl p-2.5 text-xs text-white placeholder-[#6c7a93] focus:outline-none focus:border-[#60a5fa] transition-colors';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setQuoteRef(ref);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 text-[#2dd4bf] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          B2B Quotation Request Received
        </h1>
        <p className="text-xs text-[#9aa7bd] max-w-md mx-auto leading-relaxed">
          Reference Number: <strong className="font-mono text-white">{quoteRef}</strong>. Our enterprise sales engineering desk in Maninagar will review your BOM and send an official stamped GST quotation with tier pricing during business hours (Mon–Sat, 10:00–20:00 IST).
        </p>

        <div className="p-5 rounded-2xl bg-[#0c111d] border border-white/10 text-xs text-[#cbd5e1] text-left max-w-md mx-auto space-y-2">
          <p><strong className="text-white">Firm:</strong> {companyName}</p>
          {gstin && <p><strong className="text-white">GSTIN:</strong> <span className="font-mono">{gstin}</span></p>}
          <p><strong className="text-white">Contact:</strong> {contactName} ({phone})</p>
          <p><strong className="text-white">Subject:</strong> {projectTitle}</p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3 px-6 rounded-xl text-xs transition-colors"
        >
          <span>Return to Storefront</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#2563eb]/15 border border-[#60a5fa]/30 text-[#60a5fa] text-xs font-mono font-semibold">
          <FileSpreadsheet className="w-4 h-4" /> Official Enterprise B2B Bill of Materials (BOM)
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em]">
          Request a Custom Volume Project Quotation
        </h1>
        <p className="text-xs sm:text-sm text-[#9aa7bd] max-w-2xl leading-relaxed">
          For large turnkey infrastructure installations, government/educational tenders, system integrators, and OEM volume orders. Get direct manufacturer-backed pricing, credit terms, and priority stock allocation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-[#0c111d] p-6 sm:p-8 rounded-3xl border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white pb-2.5 border-b border-white/10">
              Company &amp; RFQ Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Company / Firm Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Infotech Systems Gujarat Pvt Ltd"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Company GSTIN (for 18% Input Credit)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="24AAACT1234F1Z1"
                  className={`${inputClass} font-mono uppercase`}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Contact Person Name *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Rajesh Shah"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Contact Phone Number *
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
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Project Title or Tender Reference *
                </label>
                <input
                  type="text"
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. 500-Node Datacenter Cabling & Server Memory Upgrade"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Itemized BOM / Part Numbers &amp; Quantities *
                </label>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="List exact SKUs, quantities, and target prices (e.g., 50 boxes of D-Link Cat6 305m roll, 100 modules of Crucial 16GB DDR4, 20 units of Samsung 980 PRO 1TB)."
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#2563eb]/25 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Submit Project RFQ for Direct Wholesale Pricing</span>
            </button>
            <p className="text-[11px] text-[#9aa7bd] text-center">
              Your details are used solely to prepare your hardware quotation. See our{' '}
              <Link href="/privacy" className="text-[#60a5fa] underline">Privacy Policy (DPDP Act 2023)</Link>.
            </p>
          </form>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-3xl bg-[#0c111d] text-white space-y-4 border border-white/10">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#60a5fa]">
              Shreeji B2B Desk
            </h3>
            <p className="text-xs text-[#9aa7bd] leading-relaxed">
              Serving government departments, corporate campuses, IT parks, and educational institutes across Ahmedabad and Gujarat.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center gap-2.5 text-[#cbd5e1]">
                <Phone className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <span className="font-mono">+91 93777 04344</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#cbd5e1]">
                <Mail className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <span>sales@shreejiinfo.in</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#cbd5e1]">
                <Building2 className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <span>Sakar Complex, Maninagar, Ahmedabad 380008</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RequestQuotePage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-xs text-[#9aa7bd]">Loading quote request form…</div>}>
      <RequestQuoteForm />
    </Suspense>
  );
}
