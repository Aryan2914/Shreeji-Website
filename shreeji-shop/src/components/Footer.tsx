import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0e131f] text-[#cbd2dd] border-t border-[#1e2636]">
      {/* Operational Assurance Bar */}
      <div className="border-b border-[#1e2636]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div>
              <dt className="font-display font-semibold text-white text-sm">Same-Day Ahmedabad Dispatch</dt>
              <dd className="text-[#9aa6ba] mt-1 leading-relaxed">
                Direct Porter fulfillment across Ahmedabad &amp; Gandhinagar (Mon–Sat, 10:00–19:00 IST, subject to stock).
              </dd>
            </div>
            <div>
              <dt className="font-display font-semibold text-white text-sm">18% GST Tax Invoices</dt>
              <dd className="text-[#9aa6ba] mt-1 leading-relaxed">
                Official OEM warranty hardware billed from TallyPrime with compliant B2B GST input credit invoices.
              </dd>
            </div>
            <div>
              <dt className="font-display font-semibold text-white text-sm">Maninagar Counter Pickup</dt>
              <dd className="text-[#9aa6ba] mt-1 leading-relaxed">
                Live stock verification and walk-in counter collection at Sakar Complex, Jawahar Chowk.
              </dd>
            </div>
            <div>
              <dt className="font-display font-semibold text-white text-sm">Tiered Volume Pricing</dt>
              <dd className="text-[#9aa6ba] mt-1 leading-relaxed">
                Automated quantity breaks for system integrators, campuses, and OEMs.
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Main Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <span className="font-display text-base font-bold tracking-[-0.02em] text-white block">
              Shreeji Infotech
            </span>
            <p className="text-xs text-[#9aa6ba] leading-relaxed max-w-sm">
              Gujarat’s enterprise distributor for structured Cat6/Cat6A cabling, Crucial &amp; Kingston memory, Samsung NVMe SSDs, and IP67 industrial M12 connectivity.
            </p>
            <div className="text-xs text-[#9aa6ba] space-y-1 font-mono tabular-nums pt-1">
              <p>GST Billing · Official TallyPrime Tax Invoice</p>
              <p>State Code · 24 (Gujarat CGST + SGST)</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold text-white mb-4">Hardware Categories</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa6ba]">
              <li><Link href="/category/networking" className="hover:text-white transition-colors">Cat6 &amp; Cat6A Pure Copper Cables</Link></li>
              <li><Link href="/category/desktop-ram" className="hover:text-white transition-colors">Crucial &amp; Kingston DDR4/DDR5 RAM</Link></li>
              <li><Link href="/category/ssd-storage" className="hover:text-white transition-colors">Samsung 980 PRO NVMe SSDs</Link></li>
              <li><Link href="/category/m12-industrial" className="hover:text-white transition-colors">Industrial IP67 M12 Sensors</Link></li>
              <li><Link href="/category/switches" className="hover:text-white transition-colors">24 &amp; 48-Port Gigabit PoE+ Switches</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold text-white mb-4">Procurement &amp; Legal</h4>
            <ul className="space-y-2.5 text-xs text-[#9aa6ba]">
              <li><Link href="/request-quote" className="hover:text-white transition-colors">Project BOM / RFQ</Link></li>
              <li><Link href="/auth" className="hover:text-white transition-colors">B2B Account</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart &amp; Tiers</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy (DPDP)</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund" className="hover:text-white transition-colors">Returns &amp; Warranty</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-white mb-4">Showroom &amp; Counter</h4>
            <div className="flex items-start gap-2.5 text-xs text-[#9aa6ba]">
              <MapPin className="w-4 h-4 text-[#7aa8ff] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#9aa6ba] font-mono tabular-nums">
              <Phone className="w-4 h-4 text-[#7aa8ff] shrink-0" aria-hidden="true" />
              <a href="tel:+919377704344" className="hover:text-white transition-colors">+91 93777 04344</a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#9aa6ba]">
              <Mail className="w-4 h-4 text-[#7aa8ff] shrink-0" aria-hidden="true" />
              <a href="mailto:sales@shreejiinfo.in" className="hover:text-white transition-colors">sales@shreejiinfo.in</a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#9aa6ba]">
              <Clock className="w-4 h-4 text-[#7aa8ff] shrink-0" aria-hidden="true" />
              <span>Mon–Sat · 10:00 AM – 8:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1e2636] py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7c899e]">
          <p>© 2026 Shreeji Infotech. All rights reserved.</p>
          <p>Grievance Officer: Aryan Parikh · sales@shreejiinfo.in · Ahmedabad, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
