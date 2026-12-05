import React from 'react';
import { PRODUCTS, CATEGORIES } from '@/lib/catalog';
import { KineticHomeClient } from '@/components/KineticHomeClient';
import { LiveTallyCatalog } from '@/components/LiveTallyCatalog';
import { getTallySnapshot, mergeProductsWithTally } from '@/lib/tally-inventory';

export const revalidate = 60;

export default async function HomePage() {
  const snapshot = await getTallySnapshot();
  const liveProducts = mergeProductsWithTally(PRODUCTS, snapshot);
  const featuredProducts = liveProducts.filter((p) => p.is_featured);

  return (
    <>
      <KineticHomeClient categories={CATEGORIES} products={featuredProducts} />
      {snapshot && snapshot.items.length > 0 && (
        <div className="bg-[#060911] border-t border-white/10 pb-16">
          <LiveTallyCatalog items={snapshot.items} syncedAt={snapshot.synced_at} compact />
        </div>
      )}
    </>
  );
}
