import React from 'react';
import { PriceTier } from '@/types';

interface TierPricingTableProps {
  tiers: PriceTier[];
  retailPrice: number;
  currentQuantity?: number;
}

export function TierPricingTable({ tiers, retailPrice, currentQuantity = 1 }: TierPricingTableProps) {
  if (!tiers || tiers.length === 0) return null;

  const sortedTiers = [...tiers].sort((a, b) => a.min_quantity - b.min_quantity);

  return (
    <div className="rounded-xl border border-white/10 overflow-hidden bg-[#0c111d]">
      <div className="bg-[#080c15] px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-white font-display">
          Volume Tier Pricing
        </span>
        <span className="text-[11px] font-medium text-[#2dd4bf] bg-[#2dd4bf]/10 border border-[#2dd4bf]/25 px-2 py-0.5 rounded">
          18% GST Input Credit Eligible
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 text-[#9aa7bd] font-medium bg-[#0a0f1c]">
              <th className="py-2.5 px-4 font-medium">Quantity</th>
              <th className="py-2.5 px-4 font-medium">Unit Price</th>
              <th className="py-2.5 px-4 font-medium">Savings vs MRP</th>
              <th className="py-2.5 px-4 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8 text-[#f4f7fb]">
            {sortedTiers.map((tier, idx) => {
              const nextTier = sortedTiers[idx + 1];
              const qtyRange = nextTier
                ? `${tier.min_quantity}–${nextTier.min_quantity - 1} units`
                : `${tier.min_quantity}+ units`;

              const savings =
                retailPrice > tier.price
                  ? Math.round(((retailPrice - tier.price) / retailPrice) * 100)
                  : 0;

              const isCurrent =
                currentQuantity >= tier.min_quantity &&
                (!nextTier || currentQuantity < nextTier.min_quantity);

              return (
                <tr
                  key={tier.tier_name}
                  className={isCurrent ? 'bg-[#2563eb]/15 font-medium' : 'hover:bg-white/4 transition-colors'}
                >
                  <td className="py-2.5 px-4 tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      {isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa]" aria-hidden="true" />
                      )}
                      {qtyRange}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 font-mono font-semibold text-sm text-white tabular-nums">
                    ₹{tier.price.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-4 text-[#2dd4bf] font-medium tabular-nums">
                    {savings > 0 ? `${savings}% off` : 'Standard'}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[11px] text-[#9aa7bd]">
                    {isCurrent ? (
                      <span className="text-[#60a5fa] font-semibold">Active</span>
                    ) : (
                      'Volume tier'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
