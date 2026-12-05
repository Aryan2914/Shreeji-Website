import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Shreeji Infotech',
  description:
    'Privacy Policy and DPDP Act 2023 notice for Shreeji Infotech Enterprise Hardware Store, Maninagar, Ahmedabad.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="rounded-3xl bg-[#0c111d] border border-white/10 p-6 sm:p-10 space-y-6">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#2563eb]/15 border border-[#60a5fa]/30 text-[#60a5fa]">
            DPDP Act 2023 &amp; Privacy Notice
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] mt-3">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[#9aa7bd] mt-2">
            Effective: 1 January 2026 · Shreeji Infotech, Maninagar, Ahmedabad
          </p>
        </div>

        <div className="space-y-6 text-sm text-[#cbd5e1] leading-relaxed">
          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">1. Data Fiduciary</h2>
            <p>
              <strong>Shreeji Infotech</strong> (Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat, India) processes personal data submitted on this B2B hardware storefront in accordance with the <strong>Digital Personal Data Protection Act, 2023 (India)</strong> and applicable IT Rules.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">2. Information Collected</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#9aa7bd]">
              <li><strong className="text-white">Contact &amp; Delivery Details:</strong> Name, phone/WhatsApp number, official email, and delivery address.</li>
              <li><strong className="text-white">B2B GST Details:</strong> Company legal name and 15-digit Buyer GSTIN when requesting GST Input Tax Credit invoices.</li>
              <li><strong className="text-white">Procurement Details:</strong> Requested SKUs, BOM line items, quotation references, and delivery preferences.</li>
              <li><strong className="text-white">Security Telemetry:</strong> Request IP addresses used solely for API rate limiting and abuse prevention.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">3. Purpose &amp; Non-Sale Commitment</h2>
            <p>
              Data is used strictly to verify showroom stock, prepare GST quotations, issue statutory TallyPrime GST Tax Invoices, arrange local or courier dispatch, and provide warranty support. <strong>We never sell or rent customer data to third parties.</strong>
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">4. Your Rights Under DPDP Act, 2023</h2>
            <p>
              You may request access, correction, updating, or erasure of your personal data (subject to statutory GST invoice retention obligations under Indian tax law), or withdraw consent at any time by emailing <a href="mailto:sales@shreejiinfo.in" className="text-[#60a5fa] underline">sales@shreejiinfo.in</a>.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">5. Grievance Officer</h2>
            <div className="p-4 rounded-xl bg-[#080c15] border border-[#60a5fa]/25 text-xs space-y-1">
              <p><strong className="text-white">Grievance Officer:</strong> Aryan Parikh (Shreeji Infotech)</p>
              <p><strong className="text-white">Address:</strong> Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat, India</p>
              <p><strong className="text-white">Email:</strong> <a href="mailto:sales@shreejiinfo.in" className="text-[#60a5fa] underline">sales@shreejiinfo.in</a> · <strong className="text-white">Phone:</strong> <a href="tel:+919377704344" className="text-[#60a5fa] underline">+91 93777 04344</a></p>
              <p className="text-[#9aa7bd]">Acknowledgment within 48 hours; resolution within 30 days.</p>
            </div>
          </section>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-wrap gap-5 text-xs text-[#9aa7bd]">
          <Link href="/" className="hover:text-white transition-colors">← Back to Store</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/refund" className="hover:text-white transition-colors">Return &amp; Warranty Policy</Link>
        </div>
      </div>
    </div>
  );
}
