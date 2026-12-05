import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES, getProductsByCategory } from '@/lib/catalog';
import { CategoryClientView } from './CategoryClientView';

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
    return { title: 'Category Not Found â€” Shreeji Infotech' };
  }

  return {
    title: `${category.name} in Ahmedabad â€” Shreeji Infotech`,
    description: `${category.description} Same-day 2-Hour Express Delivery in Ahmedabad via Porter. B2B wholesale prices with GST input tax credit.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-transparent dark:from-zinc-900 dark:via-zinc-900/50 p-6 sm:p-8 rounded-3xl border border-[#c6daf7]/60 ">
        <span className="text-xs font-bold text-[#1248a8] uppercase tracking-widest">
          Hardware Category
        </span>
        <h1 className="text-3xl font-black text-zinc-950  mt-1">
          {category.name}
        </h1>
        <p className="text-sm text-zinc-600  mt-2 max-w-2xl leading-relaxed">
          {category.description}
        </p>
      </div>

      {/* Filterable Products List */}
      <CategoryClientView category={category} initialProducts={products} />
    </div>
  );
}
