'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  FileSpreadsheet,
  CheckCircle2,
  Building2,
  ShieldCheck,
  Zap,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setQuoteRef(ref);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto text-2xl">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 ">
          B2B Quotation Request Received!
        </h1>
        <p className="text-xs text-zinc-600  max-w-md mx-auto leading-relaxed">
          Reference Number: <strong className="font-mono text-zinc-900 ">{quoteRef}</strong>. Our enterprise sales engineering desk in Navrangpura will review your BOM and send an official stamped GST quotation with tier pricing within 2 business hours.
        </p>

        <div className="p-4 rounded-2xl bg-zinc-50  border border-zinc-200  text-xs text-left max-w-md mx-auto space-y-2">
          <p><strong>Firm:</strong> {companyName}</p>
          {gstin && <p><strong>GSTIN:</strong> {gstin}</p>}
          <p><strong>Contact:</strong> {contactName} ({phone})</p>
          <p><strong>Subject:</strong> {projectTitle}</p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold py-3 px-6 rounded-xl text-xs transition-colors"
        >
          <span>Return to Storefront</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ebf2fc] dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 text-xs font-bold">
          <FileSpreadsheet className="w-4 h-4" /> Official Enterprise B2B Bill of Materials (BOM)
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-zinc-950  tracking-tight">
          Request a Custom Volume Project Quotation
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600  max-w-2xl leading-relaxed">
          For large turnkey infrastructure installations, government/educational tenders, system integrators, and OEM volume orders. Get direct manufacturer-backed pricing, credit terms, and guaranteed stock allocation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-8 bg-white  p-6 sm:p-8 rounded-3xl border border-zinc-200  shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900  pb-2 border-b border-zinc-100 ">
              Company & RFQ Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Company / Firm Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Infotech Systems Gujarat Pvt Ltd"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Company GSTIN (for 18% Input Credit)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="24AAACT1234F1Z1"
                  className="w-full font-mono uppercase bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Contact Person Name *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Rajesh Shah"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Contact Phone Number *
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
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-zinc-700  mb-1">
                  Project Title or Tender Reference *
                </label>
                <input
                  type="text"
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. 500-Node Datacenter Cabling & Server Memory Upgrade"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-zinc-700  mb-1">
                  Itemized BOM / Part Numbers & Quantities *
                </label>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="List exact SKUs, quantities, and target prices (e.g., 50 boxes of D-Link Cat6 305m roll, 100 modules of Crucial 16GB DDR4, 20 units of Samsung 980 PRO 1TB)."
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold py-3.5 px-6 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-md shadow-orange-600/20"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Submit Project RFQ for Direct Wholesale Pricing</span>
            </button>
          </form>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-3xl bg-zinc-900 text-white space-y-4 border border-zinc-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              Shreeji B2B Desk
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Serving government departments, corporate campuses, IT parks, and educational institutes across Ahmedabad and Gujarat.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center gap-2 text-zinc-300">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <span>B2B Direct: +91 98250 12345</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <span>b2b@shreejiinfo.in</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Building2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Navrangpura Showroom & Warehouse</span>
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
    <Suspense fallback={<div className="p-16 text-center text-xs text-zinc-500">Loading quote request form...</div>}>
      <RequestQuoteForm />
    </Suspense>
  );
}
