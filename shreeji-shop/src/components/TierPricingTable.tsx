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
    <div className="rounded-xl border border-[#e2e6ec] overflow-hidden bg-white">
      <div className="bg-[#f7f8fa] px-4 py-3 border-b border-[#e2e6ec] flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0e131f] font-display">
          Volume Tier Pricing
        </span>
        <span className="text-[11px] font-medium text-[#0f766e] bg-[#e8f5f3] px-2 py-0.5 rounded">
          18% GST Input Credit Eligible
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#e2e6ec] text-[#647084] font-medium bg-white">
              <th className="py-2.5 px-4 font-medium">Quantity</th>
              <th className="py-2.5 px-4 font-medium">Unit Price</th>
              <th className="py-2.5 px-4 font-medium">Savings vs MRP</th>
              <th className="py-2.5 px-4 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef1f6] text-[#0e131f]">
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
                  className={isCurrent ? 'bg-[#ebf2fc]/70 font-medium' : 'hover:bg-[#f7f8fa] transition-colors'}
                >
                  <td className="py-2.5 px-4 tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      {isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1248a8]" aria-hidden="true" />
                      )}
                      {qtyRange}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 font-mono font-semibold text-sm tabular-nums">
                    ₹{tier.price.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-4 text-[#0f766e] font-medium tabular-nums">
                    {savings > 0 ? `${savings}% off` : 'Standard'}
                  </td>
                  <td className="py-2.5 px-4 text-right text-[11px] text-[#647084]">
                    {isCurrent ? (
                      <span className="text-[#1248a8] font-semibold">Active</span>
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
