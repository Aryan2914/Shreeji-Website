import React from 'react';
import { PRODUCTS, CATEGORIES } from '@/lib/catalog';
import { KineticHomeClient } from '@/components/KineticHomeClient';
import { getTallySnapshot, mergeProductsWithTally } from '@/lib/tally-inventory';

export const revalidate = 60;

export default async function HomePage() {
  const snapshot = await getTallySnapshot();
  const liveProducts = mergeProductsWithTally(PRODUCTS, snapshot);
  const featuredProducts = liveProducts.filter((p) => p.is_featured);
  return <KineticHomeClient categories={CATEGORIES} products={featuredProducts} />;
}
