'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS } from '@/data/products';
import { UK_FREE_SHIPPING_THRESHOLD, UK_STANDARD_SHIPPING_FEE } from '@/lib/shipping';

export interface CartItem {
  id: string; // unique cart item id: `${productId}-${variantId}`
  productId: number;
  variantId: number;
  title: string;
  handle: string;
  price: number;
  quantity: number;
  sku: string;
  size: string | null;
  color: string | null;
  image: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>, openDrawer?: boolean) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  totalPrice: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = UK_FREE_SHIPPING_THRESHOLD;
const STANDARD_SHIPPING_FEE = UK_STANDARD_SHIPPING_FEE;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage and auto-heal against active catalog (drops paused/removed items & syncs canonical price/SKU/image)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('swpa_cart');
      if (saved) {
        const parsed: CartItem[] = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .map((item) => {
              const product = PRODUCTS.find((p) => p.id === Number(item.productId));
              const variant = product?.variants.find((v) => v.id === Number(item.variantId));
              if (!product || !variant) return null;
              return {
                ...item,
                title: product.title,
                handle: product.handle,
                price: parseFloat(variant.price),
                sku: variant.sku || item.sku,
                image: variant.featured_image?.src || product.featuredImage,
              };
            })
            .filter(Boolean) as CartItem[];
          setItems(valid);
        }
      }
    } catch (e) {
      console.error('Failed to load cart', e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem('swpa_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [items, isInitialized]);

  const addToCart = (newItem: Omit<CartItem, 'id'>, openDrawer = true) => {
    const id = `${newItem.productId}-${newItem.variantId}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + newItem.quantity } : item
        );
      }
      return [...prev, { ...newItem, id }];
    });

    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const totalPrice = subtotal + shippingFee;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isDrawerOpen,
        setIsDrawerOpen,
        totalItems,
        subtotal,
        shippingFee,
        totalPrice,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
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
