import { Metadata } from 'next';
import { searchProducts } from '@/lib/catalog';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import { HardwareVisual } from '@/components/HardwareVisual';

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search results for "${q}" — Shreeji Infotech` : 'Search Products — Shreeji Infotech',
    description: 'Find enterprise networking, server RAM, NVMe SSDs and M12 industrial connectors.',
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams;
  const { exact, related } = searchProducts(q);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
          {q ? (
            <>
              Search Results for <span className="text-[#60a5fa]">&ldquo;{q}&rdquo;</span>
            </>
          ) : (
            'Hardware Catalog Search'
          )}
        </h1>
        <p className="text-xs text-[#9aa7bd]">
          Showing exact SKU/model matches and compatible category hardware.
        </p>
      </div>

      {/* Exact Matches */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf]" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Exact Keyword &amp; SKU Matches ({exact.length})
          </h2>
        </div>

        {exact.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#0c111d] border border-white/10 text-xs text-[#9aa7bd]">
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
                  className="group rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/50 overflow-hidden transition-colors flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] bg-[#070b14] border-b border-white/10 overflow-hidden">
                    <HardwareVisual
                      categorySlug={product.category_slug}
                      productSlug={product.slug}
                      productName={product.name}
                      brand={product.brand}
                      sku={sku.sku}
                    />
                    {product.is_express_eligible && (
                      <span className="absolute top-3 left-3 z-10 text-[10px] font-mono font-bold text-[#60a5fa] bg-[#060911]/85 border border-[#60a5fa]/30 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Zap className="w-3 h-3" /> 2-Hr Express
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-[#60a5fa] uppercase">
                        {product.brand}
                      </span>
                      <h3 className="font-display text-sm font-bold text-white group-hover:text-[#60a5fa] transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#9aa7bd] line-clamp-2 leading-relaxed">
                        {product.short_description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 mt-4 flex items-baseline justify-between text-xs">
                      <div>
                        <span className="font-mono text-base font-bold text-white tabular-nums">
                          ₹{sku.selling_price.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[10px] text-[#2dd4bf]">18% GST Included</span>
                      </div>
                      <span className="text-xs font-bold text-[#60a5fa]">View Product →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Related Hardware */}
      <div className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#60a5fa]" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Related Hardware &amp; Compatible Accessories ({related.length})
          </h2>
        </div>

        {related.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#0c111d] border border-white/10 text-xs text-[#9aa7bd]">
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
                  className="p-4 rounded-xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-[#60a5fa] uppercase">{product.brand}</span>
                    <h4 className="font-display text-xs font-bold text-white line-clamp-2 mt-1">
                      {product.name}
                    </h4>
                  </div>
                  <div className="pt-3 border-t border-white/10 mt-3 flex items-baseline justify-between text-xs">
                    <span className="font-mono font-bold text-white">
                      ₹{sku.selling_price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-[#60a5fa] font-semibold">Specs</span>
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
