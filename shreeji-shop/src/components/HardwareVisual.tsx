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

function getStudioPhotoPath(categorySlug: string, productSlug: string): string {
  if (categorySlug === 'desktop-ram' || productSlug.includes('ram') || productSlug.includes('ddr')) {
    return '/images/ram-ddr4-dark.jpg';
  }
  if (categorySlug === 'ssd-storage' || productSlug.includes('ssd') || productSlug.includes('nvme')) {
    if (productSlug.includes('sata')) return '/images/ssd-sata-dark.jpg';
    return '/images/ssd-nvme-dark.jpg';
  }
  if (categorySlug === 'networking' || productSlug.includes('cat6') || productSlug.includes('cable')) {
    if (categorySlug === 'm12-industrial' || productSlug.includes('m12')) {
      return '/images/m12-cable-dark.jpg';
    }
    return '/images/cat6-roll-dark.jpg';
  }
  if (categorySlug === 'm12-industrial' || productSlug.includes('m12')) {
    return '/images/m12-cable-dark.jpg';
  }
  if (categorySlug === 'switches' || productSlug.includes('switch') || productSlug.includes('poe')) {
    return '/images/poe-switch-dark.jpg';
  }
  return '/images/hardware-macro.jpg';
}

export function HardwareVisual({
  categorySlug,
  productSlug,
  productName,
  sku,
  priority = false,
}: HardwareVisualProps) {
  const photo = getStudioPhotoPath(categorySlug, productSlug);

  return (
    <div className="relative w-full h-full bg-[#070b14] overflow-hidden">
      <Image
        src={photo}
        alt={productName}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        priority={priority}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#090d17]/80 via-transparent to-[#060911]/20 pointer-events-none"
        aria-hidden="true"
      />
      {sku && (
        <span className="absolute bottom-3 left-3 z-10 font-mono text-[10px] text-[#cbd5e1] bg-[#060911]/80 border border-white/10 backdrop-blur-md px-2 py-0.5 rounded-md tracking-tight">
          {sku}
        </span>
      )}
    </div>
  );
}
