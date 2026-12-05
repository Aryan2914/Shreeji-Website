import { Metadata } from 'next';
import { searchProducts } from '@/lib/catalog';
import Link from 'next/link';
import { Search, Zap, ArrowRight, Package } from 'lucide-react';

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search results for "${q}" â€” Shreeji Infotech` : 'Search Products â€” Shreeji Infotech',
    description: 'Find enterprise networking, server RAM, NVMe SSDs and M12 industrial connectors.',
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams;
  const { exact, related } = searchProducts(q);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Search Header */}
      <div className="space-y-4">
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 ">
          {q ? (
            <>
              Search Results for <span className="text-[#1248a8]">&ldquo;{q}&rdquo;</span>
            </>
          ) : (
            'Hardware Catalog Search'
          )}
        </h1>
        <p className="text-xs text-zinc-500">
          Showing exact SKU/model matches and compatible category hardware.
        </p>
      </div>

      {/* â”€â”€ SECTION 1: EXACT MATCHES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-zinc-200  pb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 ">
            Exact Keyword & SKU Matches ({exact.length})
          </h2>
        </div>

        {exact.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-zinc-50  border border-zinc-200  text-xs text-zinc-500">
            No exact product or SKU matching &ldquo;{q}&rdquo;. Check the related items below or verify spelling.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exact.map((product) => {
              const sku = product.skus[0];
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="p-5 rounded-2xl bg-white  border border-zinc-200  hover:border-[#1248a8]/50 hover:shadow-lg transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#1248a8] uppercase">
                        {product.brand}
                      </span>
                      {product.is_express_eligible && (
                        <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                          <Zap className="w-3 h-3" /> 2-Hr Express
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-zinc-900  line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                      {product.short_description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100  mt-4 flex items-baseline justify-between text-xs">
                    <div>
                      <span className="text-base font-black text-zinc-900 ">
                        â‚¹{sku.selling_price.toLocaleString('en-IN')}
                      </span>
                      <span className="block text-[10px] text-zinc-400">18% GST Included</span>
                    </div>
                    <span className="text-xs font-bold text-[#1248a8]">View Product â†’</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* â”€â”€ SECTION 2: RELATED & COMPATIBLE PRODUCTS â”€â”€â”€ */}
      <div className="space-y-4 pt-6 border-t border-zinc-200 ">
        <div className="flex items-center gap-2 border-b border-zinc-200  pb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 ">
            Related Hardware & Compatible Accessories ({related.length})
          </h2>
        </div>

        {related.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-zinc-50  border border-zinc-200  text-xs text-zinc-500">
            No additional related hardware for this query.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((product) => {
              const sku = product.skus[0];
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="p-4 rounded-xl bg-white  border border-zinc-200/80  hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">{product.brand}</span>
                    <h4 className="text-xs font-bold text-zinc-900  line-clamp-2 mt-0.5">
                      {product.name}
                    </h4>
                  </div>
                  <div className="pt-3 border-t border-zinc-100  mt-2 flex items-baseline justify-between text-xs">
                    <span className="font-bold text-zinc-900 ">â‚¹{sku.selling_price}</span>
                    <span className="text-[10px] text-[#1248a8] font-semibold">Specs</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
