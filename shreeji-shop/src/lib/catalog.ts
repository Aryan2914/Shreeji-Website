import { Category, Product } from '@/types';

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Networking & Structured Cabling',
    slug: 'networking',
    description: 'Cat6/Cat6A UTP cables, 24/48-port patch panels, keystone jacks & RJ45 connectors.',
    icon: 'Network',
    product_count: 14,
  },
  {
    id: 2,
    name: 'Desktop & Server RAM',
    slug: 'desktop-ram',
    description: 'High-speed DDR4 & DDR5 UDIMM/ECC memory modules from Crucial, Kingston & Corsair.',
    icon: 'Cpu',
    product_count: 22,
  },
  {
    id: 3,
    name: 'NVMe & SATA Solid State Drives',
    slug: 'ssd-storage',
    description: 'PCIe Gen4/Gen5 M.2 NVMe SSDs & 2.5-inch enterprise SATA drives for workstations & servers.',
    icon: 'HardDrive',
    product_count: 18,
  },
  {
    id: 4,
    name: 'Industrial M12 Cables & Sensors',
    slug: 'm12-industrial',
    description: 'Factory automation M12 A/D-coded IP67 shielded connectors & sensor patch cords.',
    icon: 'Radio',
    product_count: 12,
  },
  {
    id: 5,
    name: 'Gigabit & PoE Network Switches',
    slug: 'switches',
    description: 'Managed & Unmanaged L2/L3 PoE+ switches for enterprise CCTV & office IT infrastructure.',
    icon: 'Server',
    product_count: 9,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'd-link-cat6-utp-cable-305m-roll',
    name: 'D-Link Cat6 UTP Solid Copper 305m Cable Roll (Blue)',
    category_id: 1,
    category_name: 'Networking & Structured Cabling',
    category_slug: 'networking',
    brand: 'D-Link',
    short_description: '23 AWG 4-Pair Solid Pure Electrolytic Copper cable designed for high-density Gigabit Ethernet.',
    description: `D-Link Category 6 UTP cable exceeds TIA/EIA-568-C.2 standards. Featuring 23 AWG solid bare annealed copper conductors with HDPE insulation and an integrated cross-separator spine (spline) to minimize Near-End Crosstalk (NEXT). Tested up to 250MHz bandwidth, perfect for VoIP, IP Surveillance, and data center Gigabit backbones.`,
    hsn_code: '85444990',
    gst_rate: 18,
    warranty: '25-Year D-Link Cabling System Warranty',
    is_featured: true,
    is_express_eligible: true,
    image_url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    attributes: [
      { key: 'conductor', label: 'Conductor Material', value: '100% Solid Electrolytic Bare Copper' },
      { key: 'gauge', label: 'Wire Gauge', value: '23 AWG' },
      { key: 'frequency', label: 'Frequency Bandwidth', value: '250', unit: 'MHz' },
      { key: 'jacket', label: 'Outer Jacket', value: 'Flame Retardant CM/CMR PVC' },
      { key: 'length', label: 'Box Length', value: '305', unit: 'Meters (1000 ft)' },
      { key: 'packaging', label: 'Packaging', value: 'Reel-in-a-Box Easy Pull' },
    ],
    skus: [
      {
        id: 101,
        sku: 'NCB-C6UBLUR-305',
        variant_label: '305m Box (Blue)',
        retail_price: 6800,
        selling_price: 5450,
        stock_quantity: 42,
        reserved_quantity: 2,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 5450 },
          { min_quantity: 5, tier_name: 'tier1', price: 5100 },
          { min_quantity: 20, tier_name: 'tier2', price: 4850 },
          { min_quantity: 50, tier_name: 'tier3', price: 4600 },
        ],
      },
      {
        id: 102,
        sku: 'NCB-C6UGRYR-305',
        variant_label: '305m Box (Grey)',
        retail_price: 6800,
        selling_price: 5450,
        stock_quantity: 28,
        reserved_quantity: 0,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 5450 },
          { min_quantity: 5, tier_name: 'tier1', price: 5100 },
          { min_quantity: 20, tier_name: 'tier2', price: 4850 },
          { min_quantity: 50, tier_name: 'tier3', price: 4600 },
        ],
      },
    ],
  },
  {
    id: 2,
    slug: 'crucial-ddr4-3200mhz-udimm-desktop-ram',
    name: 'Crucial 3200MHz DDR4 CL22 Desktop UDIMM Memory',
    category_id: 2,
    category_name: 'Desktop & Server RAM',
    category_slug: 'desktop-ram',
    brand: 'Crucial (Micron)',
    short_description: 'Engineered for seamless multitasking and instant desktop system responsiveness.',
    description: `Micron quality and reliability built into every module. Operates at standard 1.2V JEDEC compliant voltage with no BIOS tweaking needed. Instant plug-and-play upgrade for Intel 10th-14th Gen and AMD Ryzen AM4 platforms.`,
    hsn_code: '84733020',
    gst_rate: 18,
    warranty: 'Limited Lifetime Warranty (Authorized Crucial India Partner)',
    is_featured: true,
    is_express_eligible: true,
    image_url: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80',
    attributes: [
      { key: 'type', label: 'Memory Standard', value: 'DDR4' },
      { key: 'form_factor', label: 'Form Factor', value: '288-Pin UDIMM' },
      { key: 'speed', label: 'Clock Speed', value: '3200', unit: 'MHz (PC4-25600)' },
      { key: 'latency', label: 'CAS Latency', value: 'CL22' },
      { key: 'voltage', label: 'Operating Voltage', value: '1.2', unit: 'V' },
    ],
    skus: [
      {
        id: 201,
        sku: 'CT8G4DFRA32A',
        variant_label: '8GB Single Module',
        retail_price: 2400,
        selling_price: 1850,
        stock_quantity: 65,
        reserved_quantity: 3,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 1850 },
          { min_quantity: 5, tier_name: 'tier1', price: 1720 },
          { min_quantity: 20, tier_name: 'tier2', price: 1620 },
          { min_quantity: 50, tier_name: 'tier3', price: 1540 },
        ],
      },
      {
        id: 202,
        sku: 'CT16G4DFRA32A',
        variant_label: '16GB Single Module',
        retail_price: 4500,
        selling_price: 3650,
        stock_quantity: 34,
        reserved_quantity: 1,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 3650 },
          { min_quantity: 5, tier_name: 'tier1', price: 3420 },
          { min_quantity: 20, tier_name: 'tier2', price: 3250 },
          { min_quantity: 50, tier_name: 'tier3', price: 3100 },
        ],
      },
      {
        id: 203,
        sku: 'CT32G4DFD832A',
        variant_label: '32GB Dual-Rank Module',
        retail_price: 8900,
        selling_price: 7200,
        stock_quantity: 14,
        reserved_quantity: 0,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 7200 },
          { min_quantity: 5, tier_name: 'tier1', price: 6850 },
          { min_quantity: 20, tier_name: 'tier2', price: 6550 },
          { min_quantity: 50, tier_name: 'tier3', price: 6250 },
        ],
      },
    ],
  },
  {
    id: 3,
    slug: 'samsung-980-pro-pcie-gen4-nvme-ssd',
    name: 'Samsung 980 PRO PCIe 4.0 NVMe M.2 Solid State Drive',
    category_id: 3,
    category_name: 'NVMe & SATA Solid State Drives',
    category_slug: 'ssd-storage',
    brand: 'Samsung',
    short_description: 'Blistering sequential read speeds up to 7,000 MB/s for workstations and enterprise storage.',
    description: `Powered by the Samsung Elpis in-house controller for PCIe 4.0 SSDs, the 980 PRO delivers twice the data transfer rate of PCIe 3.0 SSDs while maintaining backward compatibility. Integrated nickel coating and thermal control algorithm ensure sustained peak transfer rates.`,
    hsn_code: '84717020',
    gst_rate: 18,
    warranty: '5-Year Manufacturer Warranty or TBW Limit',
    is_featured: true,
    is_express_eligible: true,
    image_url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
    attributes: [
      { key: 'interface', label: 'Host Interface', value: 'PCIe Gen 4.0 x4, NVMe 1.3c' },
      { key: 'form_factor', label: 'Form Factor', value: 'M.2 2280' },
      { key: 'read_speed', label: 'Max Sequential Read', value: '7,000', unit: 'MB/s' },
      { key: 'write_speed', label: 'Max Sequential Write', value: '5,000', unit: 'MB/s' },
      { key: 'nand', label: 'NAND Technology', value: 'Samsung V-NAND 3-bit MLC' },
    ],
    skus: [
      {
        id: 301,
        sku: 'MZ-V8P1T0BW',
        variant_label: '1TB M.2 2280',
        retail_price: 11500,
        selling_price: 8990,
        stock_quantity: 22,
        reserved_quantity: 0,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 8990 },
          { min_quantity: 5, tier_name: 'tier1', price: 8550 },
          { min_quantity: 20, tier_name: 'tier2', price: 8200 },
          { min_quantity: 50, tier_name: 'tier3', price: 7900 },
        ],
      },
      {
        id: 302,
        sku: 'MZ-V8P2T0BW',
        variant_label: '2TB M.2 2280',
        retail_price: 19500,
        selling_price: 15400,
        stock_quantity: 11,
        reserved_quantity: 1,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 15400 },
          { min_quantity: 5, tier_name: 'tier1', price: 14700 },
          { min_quantity: 20, tier_name: 'tier2', price: 14100 },
          { min_quantity: 50, tier_name: 'tier3', price: 13600 },
        ],
      },
    ],
  },
  {
    id: 4,
    slug: 'industrial-m12-4-pin-d-coded-ethernet-cable-ip67',
    name: 'Industrial M12 4-Pin D-Coded to RJ45 Shielded Ethernet Cable (IP67 PUR)',
    category_id: 4,
    category_name: 'Industrial M12 Cables & Sensors',
    category_slug: 'm12-industrial',
    brand: 'Shreeji Industrial',
    short_description: 'Ruggedized IP67 waterproof M12 D-coded connector for factory automation, robotics & harsh environments.',
    description: `Heavy-duty industrial Ethernet patch cord. Features an M12 4-pin D-coded male plug with brass nickel-plated knurled lock nuts on one end and a shielded RJ45 plug on the other. Made with high-flex oil-resistant PUR jacket and 360° braided copper shielding for noise-free PROFINET and EtherCAT communication.`,
    hsn_code: '85444299',
    gst_rate: 18,
    warranty: '2-Year Industrial Replacement Guarantee',
    is_featured: true,
    is_express_eligible: true,
    image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    attributes: [
      { key: 'coding', label: 'M12 Coding', value: 'D-Coded (4 Pin Male)' },
      { key: 'ip_rating', label: 'Ingress Protection', value: 'IP67 Waterproof / Dustproof' },
      { key: 'jacket', label: 'Jacket Material', value: 'PUR (Polyurethane) Oil & UV Resistant' },
      { key: 'shielding', label: 'Shielding Type', value: 'SF/UTP (Braid + Foil Shield)' },
      { key: 'protocols', label: 'Certified Protocols', value: 'PROFINET, EtherNet/IP, EtherCAT' },
    ],
    skus: [
      {
        id: 401,
        sku: 'M12D-RJ45-2M',
        variant_label: '2 Meters (PUR Flex)',
        retail_price: 1250,
        selling_price: 980,
        stock_quantity: 50,
        reserved_quantity: 4,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 980 },
          { min_quantity: 10, tier_name: 'tier1', price: 890 },
          { min_quantity: 50, tier_name: 'tier2', price: 820 },
          { min_quantity: 100, tier_name: 'tier3', price: 750 },
        ],
      },
      {
        id: 402,
        sku: 'M12D-RJ45-5M',
        variant_label: '5 Meters (PUR Flex)',
        retail_price: 1850,
        selling_price: 1450,
        stock_quantity: 35,
        reserved_quantity: 0,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 1450 },
          { min_quantity: 10, tier_name: 'tier1', price: 1320 },
          { min_quantity: 50, tier_name: 'tier2', price: 1220 },
          { min_quantity: 100, tier_name: 'tier3', price: 1120 },
        ],
      },
      {
        id: 403,
        sku: 'M12D-RJ45-10M',
        variant_label: '10 Meters (PUR Flex)',
        retail_price: 2950,
        selling_price: 2350,
        stock_quantity: 20,
        reserved_quantity: 0,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 2350 },
          { min_quantity: 10, tier_name: 'tier1', price: 2150 },
          { min_quantity: 50, tier_name: 'tier2', price: 1980 },
          { min_quantity: 100, tier_name: 'tier3', price: 1820 },
        ],
      },
    ],
  },
  {
    id: 5,
    slug: 'tp-link-24-port-gigabit-rackmount-switch',
    name: 'TP-Link TL-SG1024D 24-Port Gigabit Desktop/Rackmount Switch',
    category_id: 5,
    category_name: 'Gigabit & PoE Network Switches',
    category_slug: 'switches',
    brand: 'TP-Link',
    short_description: '24 10/100/1000Mbps RJ45 ports with auto MDI/MDIX and steel rackmount casing.',
    description: `Plug and play high-bandwidth rackmount switch. Features 48Gbps switching capacity, 802.3x flow control, and innovative energy-efficient technology saving up to 40% power. Designed for standard 19-inch server racks.`,
    hsn_code: '85176290',
    gst_rate: 18,
    warranty: '3-Year Limited Hardware Warranty',
    is_featured: false,
    is_express_eligible: true,
    image_url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    attributes: [
      { key: 'ports', label: 'Port Density', value: '24 × 10/100/1000Mbps RJ45' },
      { key: 'capacity', label: 'Switching Fabric', value: '48', unit: 'Gbps' },
      { key: 'chassis', label: 'Enclosure', value: 'Solid Metal 13-inch / 19-inch Rackmount' },
      { key: 'power', label: 'Power Input', value: '100-240VAC 50/60Hz Internal' },
    ],
    skus: [
      {
        id: 501,
        sku: 'TL-SG1024D',
        variant_label: '24-Port Gigabit (Unmanaged)',
        retail_price: 7500,
        selling_price: 5950,
        stock_quantity: 16,
        reserved_quantity: 1,
        is_active: true,
        price_tiers: [
          { min_quantity: 1, tier_name: 'retail', price: 5950 },
          { min_quantity: 3, tier_name: 'tier1', price: 5650 },
          { min_quantity: 10, tier_name: 'tier2', price: 5350 },
          { min_quantity: 25, tier_name: 'tier3', price: 5100 },
        ],
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.category_slug === categorySlug);
}

export function searchProducts(query: string): { exact: Product[]; related: Product[] } {
  const q = query.toLowerCase().trim();
  if (!q) return { exact: [], related: [] };

  const exact: Product[] = [];
  const related: Product[] = [];

  for (const product of PRODUCTS) {
    const nameMatch = product.name.toLowerCase().includes(q);
    const skuMatch = product.skus.some((s) => s.sku.toLowerCase().includes(q));
    const brandMatch = product.brand.toLowerCase().includes(q);
    const catMatch = product.category_name.toLowerCase().includes(q);

    if (nameMatch || skuMatch) {
      exact.push(product);
    } else if (brandMatch || catMatch || product.short_description.toLowerCase().includes(q)) {
      related.push(product);
    }
  }

  return { exact, related };
}
