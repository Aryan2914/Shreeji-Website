'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Product, Category } from '@/types';
import { ExpressBadge } from '@/components/ExpressBadge';
import { HardwareVisual } from '@/components/HardwareVisual';
import {
  ArrowRight,
  FileSpreadsheet,
  Check,
  Layers,
  Cpu,
  Network,
  HardDrive,
  Radio,
  Server,
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categoryIcons: Record<string, React.ReactNode> = {
  networking: <Network className="w-5 h-5" aria-hidden="true" />,
  'desktop-ram': <Cpu className="w-5 h-5" aria-hidden="true" />,
  'ssd-storage': <HardDrive className="w-5 h-5" aria-hidden="true" />,
  'm12-industrial': <Radio className="w-5 h-5" aria-hidden="true" />,
  switches: <Server className="w-5 h-5" aria-hidden="true" />,
};

interface KineticHomeClientProps {
  categories: Category[];
  products: Product[];
}

export function KineticHomeClient({ categories, products }: KineticHomeClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const visibleProducts =
    activeTab === 'all' ? products : products.filter((p) => p.category_slug === activeTab);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.shop-hero-line', {
          yPercent: 110,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });

        gsap.to('.shop-hero-bg', {
          yPercent: 12,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: '.shop-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to('.shop-rack-bg', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.shop-rack-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        gsap.from('.shop-bento-item', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.shop-bento-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  const handleSpotlight = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div ref={containerRef} className="pb-24 bg-[#060911] text-[#f4f7fb]">
      {/* Scroll-linked top optical progress beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#2dd4bf] z-[90] pointer-events-none"
      />

      {/* ── KINETIC 3D HERO ──────────────────────────────────── */}
      <section className="shop-hero relative overflow-hidden border-b border-white/10 min-h-[82dvh] flex items-center">
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/hero-studio.jpg"
            alt=""
            fill
            priority
            className="shop-hero-bg object-cover object-[70%_center] opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060911]/95 via-[#060911]/75 to-[#060911]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-transparent to-[#060911]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-white tracking-[-0.035em] leading-[1.02]">
                <span className="block overflow-hidden pb-1">
                  <span className="shop-hero-line block">Enterprise hardware,</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="shop-hero-line block text-[#60a5fa]">stocked in Ahmedabad.</span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-[17px] text-[#a3b1c6] leading-[1.65] max-w-[54ch]"
              >
                Authorized distributor for pure-copper Cat6A cabling, Crucial &amp; Kingston memory, Samsung PCIe 4.0 NVMe SSDs, and IP67 industrial M12 connectivity. Walk-in Maninagar pickup or same-day Ahmedabad Porter dispatch.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/category/networking"
                    className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-6 py-3.5 rounded-xl text-sm shadow-lg shadow-[#2563eb]/30 transition-colors"
                  >
                    <span>Explore hardware catalog</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/request-quote"
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-xl text-sm border border-white/15 backdrop-blur-md transition-colors"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-[#60a5fa]" aria-hidden="true" />
                    <span>Submit B2B quote</span>
                  </Link>
                </motion.div>
              </motion.div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap gap-x-7 gap-y-2 text-xs text-[#9aa7bd]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  Official OEM warranty stock
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  18% GST input credit invoices
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  Auto-applied volume breaks
                </span>
              </div>
            </div>

            {/* Right: Live Fulfillment & Pincode Desk */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div
                onPointerMove={handleSpotlight}
                className="spotlight-tile rounded-2xl p-6 bg-[#0c111d]/90 border border-white/15 backdrop-blur-xl space-y-5 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h2 className="font-display text-base font-bold text-white">
                      Maninagar Fulfillment Desk
                    </h2>
                    <p className="text-xs text-[#9aa7bd] mt-0.5">
                      Sakar Complex, Jawahar Chowk, Ahmedabad 380008
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-[#2dd4bf] bg-[#2dd4bf]/10 border border-[#2dd4bf]/25 px-2.5 py-1 rounded-md">
                    Counter Open
                  </span>
                </div>

                <ExpressBadge />

                <dl className="divide-y divide-white/10 text-xs">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#9aa7bd]">Walk-in pickup</dt>
                    <dd className="font-medium text-white text-right">Mon–Sat, 10:00–20:00</dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#9aa7bd]">Express dispatch window</dt>
                    <dd className="font-mono font-medium text-[#60a5fa] tabular-nums text-right">Mon–Sat 10:00–19:00 IST</dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#9aa7bd]">Settlement rails</dt>
                    <dd className="font-medium text-white text-right">UPI · NEFT/RTGS · Verified Payment Link · POS</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ASYMMETRIC SPOTLIGHT CATEGORY BENTO ───────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
            Infrastructure categories
          </h2>
          <Link
            href="/category/networking"
            className="text-xs font-semibold text-[#60a5fa] hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            <span>Browse all catalog lines</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="shop-bento-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => {
            const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                onPointerMove={handleSpotlight}
                className={`${spanClass} shop-bento-item spotlight-tile group flex flex-col justify-between p-6 rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/45 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-[#60a5fa]/25 flex items-center justify-center text-[#60a5fa] group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                      {categoryIcons[cat.slug] || <Layers className="w-5 h-5" aria-hidden="true" />}
                    </div>
                    <span className="font-mono text-[11px] text-[#9aa7bd] tabular-nums">
                      {cat.product_count} SKUs
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white group-hover:text-[#60a5fa] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#9aa7bd] mt-1.5 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#9aa7bd] group-hover:text-white transition-colors">
                  <span>Inspect specs</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── INTERACTIVE MORPHING-TAB HARDWARE CATALOG ─────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
              In-stock hardware ready for dispatch
            </h2>
            <p className="text-xs text-[#9aa7bd] mt-1">
              Filter live inventory with spring-morphing category tabs · GST included in listed rates
            </p>
          </div>

          {/* Framer Motion layoutId Morphing Pill Bar */}
          <div
            role="tablist"
            aria-label="Filter hardware by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0c111d] border border-white/10"
          >
            {[{ slug: 'all', name: 'All' }, ...categories.slice(0, 4)].map((tab) => {
              const isActive = activeTab === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.slug)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#9aa7bd] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCatalogPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#2563eb] -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProducts.map((product) => {
            const firstSku = product.skus[0];
            const lowestTier =
              firstSku.price_tiers && firstSku.price_tiers.length > 1
                ? firstSku.price_tiers[firstSku.price_tiers.length - 1]
                : null;

            return (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onPointerMove={handleSpotlight}
                className="spotlight-tile group flex flex-col rounded-2xl bg-[#0c111d] border border-white/10 hover:border-[#60a5fa]/45 overflow-hidden transition-colors"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative aspect-[4/3] bg-gradient-to-b from-[#131c31] to-[#090d17] border-b border-white/10 block overflow-hidden"
                >
                  <HardwareVisual
                    categorySlug={product.category_slug}
                    productSlug={product.slug}
                    productName={product.name}
                    brand={product.brand}
                    sku={firstSku.sku}
                  />
                  {product.is_express_eligible && (
                    <span className="absolute top-3 left-3 bg-[#060911]/90 text-[#60a5fa] border border-[#60a5fa]/30 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md">
                      2-Hr Express
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-[#060911]/90 text-[#2dd4bf] border border-[#2dd4bf]/25 font-mono text-[10px] px-2 py-0.5 rounded-md tabular-nums">
                    {firstSku.stock_quantity > 0 ? `${firstSku.stock_quantity} in stock` : 'Backorder'}
                  </span>
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#60a5fa]">{product.brand}</span>
                    <span className="font-mono text-[#6c7a93]">HSN {product.hsn_code}</span>
                  </div>

                  <Link
                    href={`/product/${product.slug}`}
                    className="font-display text-sm font-bold text-white mt-1.5 line-clamp-2 hover:text-[#60a5fa] transition-colors leading-snug"
                  >
                    {product.name}
                  </Link>

                  <p className="text-xs text-[#9aa7bd] mt-1.5 line-clamp-2 leading-relaxed">
                    {product.short_description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-lg font-semibold text-white tabular-nums">
                        ₹{firstSku.selling_price.toLocaleString('en-IN')}
                      </span>
                      {firstSku.retail_price > firstSku.selling_price && (
                        <span className="font-mono text-xs text-[#6c7a93] line-through tabular-nums">
                          ₹{firstSku.retail_price.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-[10px] font-medium text-[#2dd4bf] ml-auto">
                        Incl. 18% GST
                      </span>
                    </div>

                    {lowestTier && (
                      <p className="text-[11px] text-[#9aa7bd] mt-1 font-mono tabular-nums">
                        Bulk from ₹{lowestTier.price.toLocaleString('en-IN')}/unit ({lowestTier.min_quantity}+)
                      </p>
                    )}

                    <Link
                      href={`/product/${product.slug}`}
                      className="mt-4 block w-full text-center bg-white/8 hover:bg-[#2563eb] text-white font-semibold py-2.5 px-4 rounded-xl text-xs border border-white/10 hover:border-[#2563eb] transition-colors"
                    >
                      View specifications
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* ── SCRUBBED PARALLAX ENTERPRISE RACK BANNER ──────────── */}
      <section className="shop-rack-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="relative rounded-3xl overflow-hidden border border-white/15 p-8 sm:p-14 text-white min-h-[380px] flex items-center">
          <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
            <Image
              src="/images/enterprise-rack.jpg"
              alt=""
              fill
              className="shop-rack-bg object-cover opacity-70 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060911]/95 via-[#060911]/80 to-[#060911]/35" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center font-mono text-[11px] text-[#2dd4bf] bg-[#2dd4bf]/10 border border-[#2dd4bf]/25 px-2.5 py-1 rounded-md">
                B2B Wholesale &amp; GST Procurement
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-tight">
                Buying for IT rollouts, campuses, or industrial plants?
              </h2>
              <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-[56ch]">
                Open a Shreeji Infotech trade account to unlock multi-tier volume discounts, automated GSTIN input tax invoices, and OEM authorization letters.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/auth"
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-5 py-3 rounded-xl text-xs transition-colors"
                >
                  Open business account
                </Link>
                <Link
                  href="/request-quote"
                  className="bg-white/8 hover:bg-white/15 text-white font-semibold px-5 py-3 rounded-xl text-xs border border-white/15 backdrop-blur-md transition-colors"
                >
                  Upload project BOM
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
              <ul className="space-y-3 text-xs text-[#e2e8f0]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Automated 18% GST input credit invoices matched to company GSTIN</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Volume pricing up to 25% off retail MRP across cabling, RAM &amp; switches</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Priority Porter dispatch slots for urgent Ahmedabad site replacements</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Official brand authorization letters and verified serial tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
