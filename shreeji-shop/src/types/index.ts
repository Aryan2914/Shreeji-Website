export type AccountType = 'personal' | 'business';

export interface PriceTier {
  min_quantity: number;
  tier_name: 'retail' | 'tier1' | 'tier2' | 'tier3';
  price: number;
}

export interface ProductAttribute {
  key: string;
  label: string;
  value: string;
  unit?: string;
}

export interface ProductSku {
  id: number;
  sku: string;
  variant_label: string;
  retail_price: number;
  selling_price: number;
  stock_quantity: number;
  reserved_quantity: number;
  is_active: boolean;
  price_tiers: PriceTier[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category_id: number;
  category_name: string;
  category_slug: string;
  brand: string;
  short_description: string;
  description: string;
  hsn_code: string;
  gst_rate: number;
  warranty: string;
  is_featured: boolean;
  is_express_eligible: boolean;
  image_url: string;
  attributes: ProductAttribute[];
  skus: ProductSku[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  product_count: number;
}

export interface CartItem {
  sku_id: number;
  product_id: number;
  product_name: string;
  product_slug: string;
  sku_code: string;
  variant_label: string;
  image_url: string;
  unit_price: number;
  retail_price: number;
  quantity: number;
  stock_quantity: number;
  is_express_eligible: boolean;
  gst_rate: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  account_type: AccountType;
  business_name?: string;
  gstin?: string;
  price_tier?: 'retail' | 'tier1' | 'tier2' | 'tier3';
}
