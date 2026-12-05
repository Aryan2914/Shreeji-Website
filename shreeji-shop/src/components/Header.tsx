'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import {
  ShoppingBag,
  Search,
  Truck,
  User,
  FileText,
  Menu,
  X,
  MapPin,
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { CommandSearch } from '@/components/CommandSearch';

const NAV_CATEGORIES = [
  { href: '/category/networking', label: 'Networking & Cables' },
  { href: '/category/desktop-ram', label: 'Desktop & Server RAM' },
  { href: '/category/ssd-storage', label: 'NVMe & SATA SSDs' },
  { href: '/category/m12-industrial', label: 'Industrial M12' },
  { href: '/category/switches', label: 'PoE+ Switches' },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { itemsCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#060911]/90 backdrop-blur-xl border-b border-white/10 text-white">
      {/* Utility Dispatch Strip */}
      <div className="bg-[#04060c] text-[#9aa7bd] text-xs py-2 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <Truck className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" aria-hidden="true" />
            <span className="truncate">
              <strong className="text-white font-semibold">Ahmedabad Express:</strong> Same-day Porter dispatch on in-stock orders (Mon–Sat 10:00–19:00 IST)
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[#9aa7bd]">
              <MapPin className="w-3.5 h-3.5 text-[#60a5fa]" aria-hidden="true" />
              Maninagar Counter · Mon–Sat 10:00–20:00
            </span>
            <Link
              href="/request-quote"
              className="text-white hover:text-[#60a5fa] underline transition-colors font-medium inline-flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              B2B GST RFQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <Image
              src="/images/favicon.png"
              alt=""
              width={36}
              height={36}
              priority
              className="w-9 h-9 rounded-lg object-contain shrink-0"
            />
            <div className="leading-none">
              <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white block">
                Shreeji <span className="text-[#60a5fa]">Infotech</span>
              </span>
              <span className="text-[11px] font-medium text-[#9aa7bd] block mt-0.5">
                Enterprise Hardware Supply
              </span>
            </div>
          </Link>

          {/* ⌘K Command Palette Search */}
          <CommandSearch />

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/request-quote"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#60a5fa]" aria-hidden="true" />
              Request Quote
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-white/10 text-white hover:bg-white/10 transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-[#9aa7bd]" aria-hidden="true" />
                  <span className="truncate max-w-[100px]">{user?.name}</span>
                  {user?.account_type === 'business' && (
                    <span className="bg-[#2563eb]/20 text-[#60a5fa] text-[10px] px-1.5 py-0.5 rounded font-semibold">
                      B2B
                    </span>
                  )}
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="text-xs text-[#9aa7bd] hover:text-red-400 font-medium px-1.5 py-1 cursor-pointer transition-colors"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#9aa7bd]" aria-hidden="true" />
                <span>Sign in</span>
              </Link>
            )}

            <Link
              href="/cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-white/5 hover:border-[#60a5fa] hover:bg-[#2563eb]/20 text-white transition-colors"
              aria-label={`Shopping cart${itemsCount > 0 ? `, ${itemsCount} items` : ''}`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {itemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#2563eb] text-white font-mono font-semibold text-[10px] min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center tabular-nums">
                  {itemsCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 md:hidden text-white rounded-lg hover:bg-white/10 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Category Strip */}
        <nav
          aria-label="Hardware categories"
          className="hidden md:flex items-center gap-1 py-2 border-t border-white/5 text-[13px] font-medium"
        >
          {NAV_CATEGORIES.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  isActive
                    ? 'bg-[#2563eb]/20 text-[#60a5fa] font-semibold'
                    : 'text-[#9aa7bd] hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/live-stock"
            className={`px-3 py-1.5 rounded-md transition-colors inline-flex items-center gap-1.5 ${
              pathname === '/live-stock'
                ? 'bg-[#2dd4bf]/15 text-[#2dd4bf] font-semibold'
                : 'text-[#2dd4bf] hover:bg-[#2dd4bf]/10'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf]" aria-hidden="true" />
            Full Catalog
          </Link>
          <Link
            href="/track/SI-240901-0001"
            className="ml-auto text-xs font-medium text-[#9aa7bd] hover:text-[#60a5fa] transition-colors"
          >
            Track Order
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 p-4 space-y-4 bg-[#0c111d]">
          <form onSubmit={handleSearch} role="search">
            <label htmlFor="mobile-search" className="sr-only">Search products</label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#9aa7bd] absolute left-3 top-2.5 pointer-events-none" aria-hidden="true" />
              <input
                id="mobile-search"
                type="search"
                placeholder="Search products…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#060911] border border-white/15 rounded-lg py-2 pl-9 pr-3 text-sm text-white"
              />
            </div>
          </form>
          <nav aria-label="Mobile categories" className="flex flex-col space-y-1 text-sm font-medium">
            {NAV_CATEGORIES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-white hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request-quote"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-[#60a5fa] font-semibold hover:bg-[#2563eb]/15"
            >
              Request Bulk B2B Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
