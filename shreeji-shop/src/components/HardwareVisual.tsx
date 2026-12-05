import React from 'react';
import Image from 'next/image';

interface HardwareVisualProps {
  categorySlug: string;
  productSlug: string;
  productName: string;
  brand: string;
  sku?: string;
  priority?: boolean;
}

function getRealPhotoPath(categorySlug: string, productSlug: string): string | null {
  if (categorySlug === 'desktop-ram' || productSlug.includes('ram') || productSlug.includes('ddr')) {
    return '/images/ram-ddr4.png';
  }
  if (categorySlug === 'ssd-storage' || productSlug.includes('ssd') || productSlug.includes('nvme')) {
    if (productSlug.includes('sata')) return '/images/ssd-sata.png';
    return '/images/ssd-nvme.png';
  }
  return null;
}

export function HardwareVisual({
  categorySlug,
  productSlug,
  productName,
  brand,
  sku,
  priority = false,
}: HardwareVisualProps) {
  const photo = getRealPhotoPath(categorySlug, productSlug);

  if (photo) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-5 bg-[#f5f7fb]">
        <Image
          src={photo}
          alt={productName}
          width={360}
          height={360}
          priority={priority}
          className="object-contain max-h-full w-auto mix-blend-multiply transition-transform duration-300 ease-out group-hover:scale-[1.05]"
        />
      </div>
    );
  }

  // Crisp CAD-grade geometric schematics calibrated for dark obsidian product stages
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 select-none">
      {categorySlug === 'networking' && (
        <svg viewBox="0 0 220 140" className="w-44 h-28 text-[#cbd5e1]" fill="none" aria-hidden="true">
          <rect x="20" y="24" width="110" height="92" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="75" cy="70" r="32" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="75" cy="70" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M130 56h54c6 0 10 4 10 10v8c0 6-4 10-10 10h-54" stroke="currentColor" strokeWidth="1.5" />
          <path d="M150 64h28M150 76h28" stroke="#2dd4bf" strokeWidth="1.5" />
          <line x1="20" y1="42" x2="130" y2="42" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <text x="28" y="36" fill="#9aa7bd" fontSize="8" fontFamily="monospace">CAT6 UTP · 305M</text>
          <text x="28" y="108" fill="#9aa7bd" fontSize="7.5" fontFamily="monospace">23 AWG PURE CU</text>
        </svg>
      )}
      {categorySlug === 'm12-industrial' && (
        <svg viewBox="0 0 220 140" className="w-44 h-28 text-[#cbd5e1]" fill="none" aria-hidden="true">
          <circle cx="72" cy="70" r="40" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="72" cy="70" r="30" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <circle cx="72" cy="52" r="4.5" fill="#60a5fa" />
          <circle cx="90" cy="70" r="4.5" fill="#2dd4bf" />
          <circle cx="72" cy="88" r="4.5" fill="#60a5fa" />
          <circle cx="54" cy="70" r="4.5" fill="#2dd4bf" />
          <line x1="112" y1="70" x2="196" y2="70" stroke="currentColor" strokeWidth="1.5" />
          <rect x="134" y="54" width="44" height="32" rx="3" fill="#0d1424" stroke="currentColor" strokeWidth="1.5" />
          <line x1="142" y1="54" x2="142" y2="86" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="150" y1="54" x2="150" y2="86" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="170" y1="54" x2="170" y2="86" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="134" y="106" fill="#9aa7bd" fontSize="8" fontFamily="monospace">M12 D-CODED · IP67</text>
        </svg>
      )}
      {categorySlug === 'switches' && (
        <svg viewBox="0 0 220 140" className="w-48 h-28 text-[#cbd5e1]" fill="none" aria-hidden="true">
          <rect x="14" y="42" width="192" height="56" rx="4" fill="#0d1424" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="54" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="42" y="54" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="60" y="54" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="78" y="54" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="102" y="54" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="120" y="54" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="138" y="54" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="156" y="54" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="178" y="54" width="18" height="12" rx="1.5" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" strokeWidth="1.3" />
          <rect x="24" y="74" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="42" y="74" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="60" y="74" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="78" y="74" width="14" height="12" rx="1.5" stroke="#60a5fa" strokeWidth="1.3" />
          <rect x="102" y="74" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="120" y="74" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="138" y="74" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="156" y="74" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <rect x="178" y="74" width="18" height="12" rx="1.5" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" strokeWidth="1.3" />
          <text x="16" y="114" fill="#9aa7bd" fontSize="8" fontFamily="monospace">1U RACK · GIGABIT POE+ / SFP</text>
        </svg>
      )}
      {categorySlug !== 'networking' && categorySlug !== 'm12-industrial' && categorySlug !== 'switches' && (
        <svg viewBox="0 0 220 140" className="w-40 h-28 text-[#cbd5e1]" fill="none" aria-hidden="true">
          <rect x="34" y="26" width="152" height="88" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <line x1="34" y1="48" x2="186" y2="48" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx="52" cy="37" r="3" fill="#60a5fa" />
          <text x="64" y="40" fill="#9aa7bd" fontSize="8" fontFamily="monospace">{brand.toUpperCase()}</text>
        </svg>
      )}
      {sku && (
        <span className="mt-2 font-mono text-[11px] text-[#9aa7bd] tracking-tight">
          {sku}
        </span>
      )}
    </div>
  );
}
