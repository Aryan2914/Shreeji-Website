'use client';

import React, { useState } from 'react';
import { Truck, CheckCircle2, AlertCircle, MapPin } from 'lucide-react';

interface ExpressBadgeProps {
  compact?: boolean;
}

export function ExpressBadge({ compact = false }: ExpressBadgeProps) {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState<'idle' | 'eligible' | 'standard'>('idle');

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!clean || clean.length !== 6) return;

    if (clean.startsWith('380') || clean.startsWith('382')) {
      setStatus('eligible');
    } else {
      setStatus('standard');
    }
  };

  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#060911]/90 text-[#60a5fa] border border-[#60a5fa]/35 backdrop-blur-md text-[11px] font-mono font-semibold">
        <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>2-Hr Ahmedabad Dispatch</span>
      </span>
    );
  }

  return (
    <div className="rounded-xl bg-[#080c15] p-4 border border-white/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-white font-display">
            Check delivery pincode
          </h4>
          <p className="text-xs text-[#9aa7bd] mt-0.5">
            Direct dispatch from our Maninagar showroom via Porter On-Demand (Mon–Sat 10:00–19:00 IST, subject to stock).
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#2563eb]/20 text-[#60a5fa] border border-[#60a5fa]/30">
          2 HRS
        </span>
      </div>

      <form onSubmit={checkPincode} className="mt-3 flex items-center gap-2">
        <label htmlFor="express-pincode" className="sr-only">
          6-digit delivery pincode
        </label>
        <div className="relative flex-1">
          <MapPin className="w-3.5 h-3.5 text-[#9aa7bd] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            id="express-pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="Enter 6-digit pincode (e.g. 380008)…"
            maxLength={6}
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, ''));
              setStatus('idle');
            }}
            className="w-full bg-[#0e1526] border border-white/15 rounded-lg pl-8 pr-3 py-2 text-xs font-mono tabular-nums text-white placeholder:font-sans placeholder-[#6c7a93] focus:border-[#60a5fa] transition-colors"
          />
        </div>
        <button
          type="submit"
          className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
        >
          Verify
        </button>
      </form>

      <div aria-live="polite">
        {status === 'eligible' && (
          <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#2dd4bf] bg-[#2dd4bf]/10 p-2.5 rounded-lg border border-[#2dd4bf]/25">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pincode {pincode} qualifies for same-day Ahmedabad Porter dispatch (Mon–Sat, 10:00–19:00 IST, subject to stock).</span>
          </div>
        )}

        {status === 'standard' && (
          <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#cbd5e1] bg-white/5 p-2.5 rounded-lg border border-white/10">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
            <span>Pincode {pincode} ships via insured surface/air courier (1–2 business days).</span>
          </div>
        )}
      </div>
    </div>
  );
}
