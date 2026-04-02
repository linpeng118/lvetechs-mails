'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem, Address } from './products';

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  description: string;
}

const VALID_COUPONS: Record<string, Coupon> = {
  SAVE10: { code: 'SAVE10', discountType: 'percentage', discountValue: 10, description: '10% off your order' },
  SAVE20: { code: 'SAVE20', discountType: 'percentage', discountValue: 20, description: '20% off your order' },
  FLAT5: { code: 'FLAT5', discountType: 'fixed', discountValue: 5, description: '$5 off your order' },
  FREESHIP: { code: 'FREESHIP', discountType: 'fixed', discountValue: 0, description: 'Free shipping' },
};

export interface EcommerceState {
  items: CartItem[];
  favorites: string[];
  recentlyViewed: Product[];
  addresses: Address[];
  defaultAddressId: string | null;
  selectedItems: string[];
  appliedCoupon: Coupon | null;
  addToCart: (product: Product, quantity: number, variants: Record<string, string>) => void;
  removeItem: (productId: string, variants: Record<string, string>) => void;
  updateQuantity: (productId: string, quantity: number, variants: Record<string, string>) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  addToRecentlyViewed: (product: Product) => void;
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  toggleCartItemSelection: (itemKey: string) => void;
  selectAllCartItems: (selected: boolean) => void;
  getSelectedCartTotal: () => number;
  getSelectedCartItemCount: () => number;
  applyCoupon: (code: string) => Coupon | null;
  removeCoupon: () => void;
}

function getItemKey(productId: string, variants: Record<string, string>): string {
  return `${productId}-${JSON.stringify(variants)}`;
}

function findCartItem(items: CartItem[], productId: string, variants: Record<string, string>): CartItem | undefined {
  return items.find(
    item =>
      item.product.id === productId &&
      JSON.stringify(item.variants) === JSON.stringify(variants)
  );
}

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      items: [],
      favorites: [],
      recentlyViewed: [],
      addresses: [],
      defaultAddressId: null,
      selectedItems: [],
      appliedCoupon: null,

      addToCart: (product, quantity, variants) => {
        set((state) => {
          const existing = findCartItem(state.items, product.id, variants);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id && JSON.stringify(item.variants) === JSON.stringify(variants)
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return {
            items: [...state.items, { product, quantity, variants }],
          };
        });
      },

      removeItem: (productId, variants) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(item.product.id === productId && JSON.stringify(item.variants) === JSON.stringify(variants))
          ),
        }));
      },

      updateQuantity: (productId, quantity, variants) => {
        if (quantity <= 0) {
          get().removeItem(productId, variants);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId && JSON.stringify(item.variants) === JSON.stringify(variants)
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => set({ items: [], selectedItems: [] }),

      toggleFavorite: (productId) => {
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId],
        }));
      },

      isFavorite: (productId) => get().favorites.includes(productId),

      addToRecentlyViewed: (product) => {
        set((state) => {
          const filtered = state.recentlyViewed.filter((p) => p.id !== product.id);
          return {
            recentlyViewed: [product, ...filtered].slice(0, 20),
          };
        });
      },

      addAddress: (address) => {
        set((state) => {
          const newAddresses = [...state.addresses, address];
          return {
            addresses: newAddresses,
            defaultAddressId: state.defaultAddressId || address.id,
          };
        });
      },

      updateAddress: (id, addressUpdate) => {
        set((state) => ({
          addresses: state.addresses.map((addr) =>
            addr.id === id ? { ...addr, ...addressUpdate } : addr
          ),
        }));
      },

      deleteAddress: (id) => {
        set((state) => {
          const newAddresses = state.addresses.filter((addr) => addr.id !== id);
          return {
            addresses: newAddresses,
            defaultAddressId:
              state.defaultAddressId === id
                ? newAddresses[0]?.id || null
                : state.defaultAddressId,
          };
        });
      },

      setDefaultAddress: (id) => set({ defaultAddressId: id }),

      getCartTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getCartItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      toggleCartItemSelection: (itemKey) => {
        set((state) => {
          const isSelected = state.selectedItems.includes(itemKey);
          return {
            selectedItems: isSelected
              ? state.selectedItems.filter(id => id !== itemKey)
              : [...state.selectedItems, itemKey]
          };
        });
      },

      selectAllCartItems: (selected) => {
        set((state) => ({
          selectedItems: selected ? state.items.map(item => getItemKey(item.product.id, item.variants)) : [],
        }));
      },

      getSelectedCartTotal: () => {
        const state = get();
        return state.items
          .filter(item => state.selectedItems.includes(getItemKey(item.product.id, item.variants)))
          .reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getSelectedCartItemCount: () => {
        const state = get();
        return state.items
          .filter(item => state.selectedItems.includes(getItemKey(item.product.id, item.variants)))
          .reduce((count, item) => count + item.quantity, 0);
      },

      applyCoupon: (code) => {
        const coupon = VALID_COUPONS[code.toUpperCase()];
        if (coupon) {
          set({ appliedCoupon: coupon });
          return coupon;
        }
        return null;
      },

      removeCoupon: () => set({ appliedCoupon: null }),
    }),
    {
      name: 'ecommerce-storage',
      partialize: (state) => ({
        items: state.items,
        favorites: state.favorites,
        addresses: state.addresses,
        defaultAddressId: state.defaultAddressId,
        selectedItems: state.selectedItems,
        appliedCoupon: state.appliedCoupon,
      }),
    }
  )
);

export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function calculateDiscount(original: number, current: number): number {
  if (original <= 0) return 0;
  return Math.round((1 - current / original) * 100);
}
