import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES, getProductsByCategory } from '@/lib/catalog';
import { getTallySnapshot, mergeProductsWithTally } from '@/lib/tally-inventory';
import { CategoryClientView } from './CategoryClientView';

export const revalidate = 60;

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return { title: 'Category Not Found — Shreeji Infotech' };
  }

  return {
    title: `${category.name} in Ahmedabad — Shreeji Infotech`,
    description: `${category.description} Same-day 2-Hour Express Delivery in Ahmedabad via Porter. B2B wholesale prices with GST input tax credit.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const snapshot = await getTallySnapshot();
  const products = mergeProductsWithTally(getProductsByCategory(slug), snapshot);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#9aa7bd]">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <span className="text-white font-medium">{category.name}</span>
      </nav>

      {/* Category Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0e1526] via-[#0c111d] to-[#080c15] p-6 sm:p-9 rounded-3xl border border-white/10">
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#2563eb]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#60a5fa] uppercase tracking-wider bg-[#2563eb]/15 border border-[#60a5fa]/30 px-2.5 py-1 rounded-md">
          Hardware Category · {products.length} SKUs
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] mt-3">
          {category.name}
        </h1>
        <p className="text-sm text-[#9aa7bd] mt-2 max-w-2xl leading-relaxed">
          {category.description}
        </p>
      </div>

      {/* Filterable Products List */}
      <CategoryClientView category={category} initialProducts={products} />
    </div>
  );
}
