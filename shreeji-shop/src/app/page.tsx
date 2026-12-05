import React from 'react';
import { PRODUCTS, CATEGORIES } from '@/lib/catalog';
import { KineticHomeClient } from '@/components/KineticHomeClient';

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.is_featured);
  return <KineticHomeClient categories={CATEGORIES} products={featuredProducts} />;
}
