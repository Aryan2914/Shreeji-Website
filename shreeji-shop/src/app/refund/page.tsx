import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Return, Refund & Warranty Policy | Shreeji Infotech',
  description:
    'DOA replacement, sealed-box return rules, OEM manufacturer warranty, and refund timelines for Shreeji Infotech Ahmedabad.',
};

export default function RefundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="rounded-3xl bg-[#0c111d] border border-white/10 p-6 sm:p-10 space-y-6">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 text-[#2dd4bf]">
            Returns, DOA &amp; OEM Warranty
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] mt-3">
            Return, Refund &amp; Warranty Policy
          </h1>
          <p className="font-mono text-xs text-[#9aa7bd] mt-2">
            Effective: 1 January 2026 · Shreeji Infotech, Maninagar, Ahmedabad
          </p>
        </div>

        <div className="space-y-6 text-sm text-[#cbd5e1] leading-relaxed">
          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">1. Dead-on-Arrival (DOA) &amp; Transit Damage</h2>
            <p>
              Report any wrong item, physical transit damage, or Dead-on-Arrival (DOA) hardware within <strong>48 hours of delivery</strong> by contacting <a href="tel:+919377704344" className="text-[#60a5fa] underline">+91 93777 04344</a> or <a href="mailto:sales@shreejiinfo.in" className="text-[#60a5fa] underline">sales@shreejiinfo.in</a> with your TallyPrime invoice number, serial photo, and uncut unboxing video.
            </p>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">2. Sealed-Box Returns &amp; Non-Returnable Hardware</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#9aa7bd]">
              <li><strong className="text-white">Pre-Dispatch Cancellation:</strong> 100% refund to original payment method before dispatch/invoicing.</li>
              <li><strong className="text-white">Unopened Sealed Box (7 Days):</strong> Factory-sealed hardware with intact seals, complete accessories, and original GST invoice may be returned or exchanged within 7 days subject to showroom inspection.</li>
              <li><strong className="text-white">Opened / Custom Hardware:</strong> Once factory seals are opened, laptops, RAM, SSDs, processors, motherboards, printers, software licenses, cut-to-length cables, and custom bulk orders are non-returnable for change of mind and are covered under official OEM warranty.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-bold text-white">3. Official OEM Warranty &amp; Refund Timelines</h2>
            <p>
              All new branded hardware carries official manufacturer warranty backed by your Shreeji Infotech TallyPrime GST Tax Invoice. Approved refunds are initiated within <strong>2 business days</strong> of verification and credited within <strong>5–7 business days</strong> to the original payment source.
            </p>
          </section>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-wrap gap-5 text-xs text-[#9aa7bd]">
          <Link href="/" className="hover:text-white transition-colors">← Back to Store</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  );
}
