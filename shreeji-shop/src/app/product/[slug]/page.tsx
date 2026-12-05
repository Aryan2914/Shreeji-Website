import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, PRODUCTS } from '@/lib/catalog';
import { getTallySnapshot, mergeProductsWithTally } from '@/lib/tally-inventory';
import { ProductDetailClient } from './ProductDetailClient';

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

// Generate static metadata for SEO on the server
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found — Shreeji Infotech',
    };
  }

  return {
    title: `${product.name} — Buy in Ahmedabad | Shreeji Infotech`,
    description: `${product.short_description} Available for same-day 2-Hour Express Delivery in Ahmedabad. HSN ${product.hsn_code}, 18% GST invoice included.`,
    keywords: [
      product.name,
      product.brand,
      product.category_name,
      'Ahmedabad 2-hour delivery',
      'Shreeji Infotech',
    ],
  };
}

// Server Component (SSR)
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const snapshot = await getTallySnapshot();
  const [liveProduct] = mergeProductsWithTally([product], snapshot);

  // Related products from same category
  const relatedProducts = mergeProductsWithTally(
    PRODUCTS.filter(
      (p) => p.category_id === product.category_id && p.id !== product.id
    ).slice(0, 4),
    snapshot
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ProductDetailClient product={liveProduct} relatedProducts={relatedProducts} />
    </div>
  );
}
