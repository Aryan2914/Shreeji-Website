import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Shreeji Infotech',
  description:
    'Terms of Service, Proforma Order Requests, TallyPrime GST Tax Invoicing, and Ahmedabad delivery terms for Shreeji Infotech.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="rounded-3xl bg-[#0c111d] border border-white/10 p-6 sm:p-10 space-y-6">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#2563eb]/15 border border-[#60a5fa]/30 text-[#60a5fa]">
            E-Commerce Disclosures &amp; Terms
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] mt-3">
            Terms of Service
          </h1>
          <p className="font-mono text-xs text-[#9aa7bd] mt-2">
            Effective: 1 January 2026 · Jurisdiction: Ahmedabad, Gujarat, India
          </p>
        </div>

        <div className="space-y-6 text-sm text-[#cbd5e1] leading-relaxed">
          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">1. Legal Entity &amp; Registered Showroom</h2>
            <p>
              Operated by <strong>Shreeji Infotech</strong>, Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat, India. Contact: <a href="tel:+919377704344" className="text-[#60a5fa] underline">+91 93777 04344</a> · <a href="mailto:sales@shreejiinfo.in" className="text-[#60a5fa] underline">sales@shreejiinfo.in</a>. Business Hours: Mon–Sat, 10:00 AM – 8:00 PM IST.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">2. Proforma Order Requests &amp; Pricing</h2>
            <p>
              Online checkout and BOM submissions create a non-binding <strong>Proforma Order Request</strong>. Orders become binding only upon showroom stock verification and verified payment receipt (UPI, NEFT/RTGS, verified payment link, or showroom counter POS). Hardware pricing is subject to distributor fluctuations until invoiced.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">3. Statutory GST Tax Invoices</h2>
            <p>
              Official GST Tax Invoices containing our registered Gujarat GSTIN, HSN codes, and CGST/SGST/IGST breakdown are issued strictly from our <strong>TallyPrime</strong> accounting system upon dispatch. Proforma estimates displayed online are for reference only and are not statutory tax invoices.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">4. Dispatch &amp; Delivery Windows</h2>
            <p>
              Same-day Ahmedabad express dispatch (via Porter or local courier) is offered for eligible in-stock hardware during <strong>Mon–Sat, 10:00 AM – 7:00 PM IST</strong>, subject to stock verification, payment confirmation, and courier partner availability. Outstation shipments dispatch via insured courier (typically 1–5 business days).
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">5. Governing Law</h2>
            <p>
              All transactions and disputes are governed by Indian law and subject to the exclusive jurisdiction of courts in <strong>Ahmedabad, Gujarat</strong>.
            </p>
          </section>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-wrap gap-5 text-xs text-[#9aa7bd]">
          <Link href="/" className="hover:text-white transition-colors">← Back to Store</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/refund" className="hover:text-white transition-colors">Return &amp; Warranty Policy</Link>
        </div>
      </div>
    </div>
  );
}
