'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Product, ProductSku } from '@/types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, sku: ProductSku, quantity?: number) => void;
  updateQuantity: (skuId: number, quantity: number) => void;
  removeItem: (skuId: number) => void;
  clearCart: () => void;
  itemsCount: number;
  subtotal: number;
  taxAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  totalAmount: number;
  guestUuid: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function getOrCreateGuestUuid(): string {
  if (typeof window === 'undefined') return '';
  let uuid = localStorage.getItem('shreeji_guest_uuid');
  if (!uuid) {
    uuid = 'guest_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    localStorage.setItem('shreeji_guest_uuid', uuid);
  }
  return uuid;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [guestUuid, setGuestUuid] = useState<string>('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const uuid = getOrCreateGuestUuid();
    setGuestUuid(uuid);

    const saved = localStorage.getItem('shreeji_cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart storage', e);
      }
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('shreeji_cart', JSON.stringify(items));
    }
  }, [items, isMounted]);

  // Dynamic B2B Tier Price calculation
  const calculateEffectivePrice = (sku: ProductSku, qty: number): number => {
    if (!sku.price_tiers || sku.price_tiers.length === 0) {
      return sku.selling_price;
    }
    const matchingTiers = [...sku.price_tiers]
      .sort((a, b) => b.min_quantity - a.min_quantity)
      .filter((tier) => qty >= tier.min_quantity);

    return matchingTiers.length > 0 ? matchingTiers[0].price : sku.selling_price;
  };

  const addItem = (product: Product, sku: ProductSku, quantity: number = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.sku_id === sku.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        const newPrice = calculateEffectivePrice(sku, newQty);
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          unit_price: newPrice,
        };
        return updated;
      } else {
        const unitPrice = calculateEffectivePrice(sku, quantity);
        const newItem: CartItem = {
          sku_id: sku.id,
          product_id: product.id,
          product_name: product.name,
          product_slug: product.slug,
          sku_code: sku.sku,
          variant_label: sku.variant_label,
          image_url: product.image_url,
          unit_price: unitPrice,
          retail_price: sku.retail_price,
          quantity,
          stock_quantity: sku.stock_quantity,
          is_express_eligible: product.is_express_eligible,
          gst_rate: product.gst_rate,
        };
        return [...prev, newItem];
      }
    });
  };

  const updateQuantity = (skuId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(skuId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.sku_id === skuId ? { ...item, quantity } : item))
    );
  };

  const removeItem = (skuId: number) => {
    setItems((prev) => prev.filter((item) => item.sku_id !== skuId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = items.reduce((acc, item) => acc + item.unit_price * item.quantity, 0);
  const subtotal = Math.round((totalAmount / 1.18) * 100) / 100;
  const taxAmount = Math.round((totalAmount - subtotal) * 100) / 100;
  const cgstAmount = Math.round((taxAmount / 2) * 100) / 100;
  const sgstAmount = Math.round((taxAmount - cgstAmount) * 100) / 100;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        itemsCount,
        subtotal,
        taxAmount,
        cgstAmount,
        sgstAmount,
        totalAmount,
        guestUuid,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
