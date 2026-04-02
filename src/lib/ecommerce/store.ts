/**
 * 电商状态管理
 * 使用 Zustand 管理购物车、用户、订单等状态
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, Address, Order } from './types';

interface CouponInfo {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase?: number;
  description: string;
}

interface EcommerceState {
  // 购物车
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, specs: Record<string, string>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCartItemSelection: (itemId: string) => void;
  selectAllCartItems: (selected: boolean) => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  getSelectedCartTotal: () => number;
  getSelectedCartItemCount: () => number;

  // 优惠券
  couponCode: string | null;
  appliedCoupon: CouponInfo | null;
  setCouponCode: (code: string | null) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // 收藏
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // 最近浏览
  recentlyViewed: string[];
  addToRecentlyViewed: (productId: string) => void;

  // 收货地址
  addresses: Address[];
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // 语言/货币偏好
  preferredCurrency: string;
  setPreferredCurrency: (currency: string) => void;
}

// 优惠券数据
const AVAILABLE_COUPONS: Record<string, CouponInfo> = {
  SAVE10: {
    code: 'SAVE10',
    discountType: 'percentage',
    discountValue: 10,
    minPurchase: 30,
    description: '10% off your order',
  },
  WELCOME20: {
    code: 'WELCOME20',
    discountType: 'fixed',
    discountValue: 20,
    minPurchase: 100,
    description: '$20 off orders over $100',
  },
  FREESHIP: {
    code: 'FREESHIP',
    discountType: 'fixed',
    discountValue: 9.99,
    minPurchase: 0,
    description: 'Free standard shipping',
  },
};

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      // 购物车
      cart: [],

      addToCart: (product, quantity, specs) => {
        const { cart } = get();
        const existingIndex = cart.findIndex(
          item => item.product.id === product.id &&
            JSON.stringify(item.selectedSpecs) === JSON.stringify(specs)
        );

        if (existingIndex >= 0) {
          const newCart = [...cart];
          newCart[existingIndex].quantity += quantity;
          newCart[existingIndex].selected = true;
          set({ cart: newCart });
        } else {
          set({
            cart: [
              ...cart,
              {
                id: `${product.id}-${Date.now()}`,
                product,
                quantity,
                selectedSpecs: specs,
                selected: true,
              },
            ],
          });
        }
      },

      removeFromCart: (itemId) => {
        set({ cart: get().cart.filter(item => item.id !== itemId) });
      },

      updateCartQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }
        set({
          cart: get().cart.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ cart: [] }),

      toggleCartItemSelection: (itemId) => {
        set({
          cart: get().cart.map(item =>
            item.id === itemId ? { ...item, selected: !item.selected } : item
          ),
        });
      },

      selectAllCartItems: (selected) => {
        set({
          cart: get().cart.map(item => ({ ...item, selected })),
        });
      },

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      getSelectedCartTotal: () => {
        return get().cart
          .filter(item => item.selected)
          .reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getSelectedCartItemCount: () => {
        return get().cart
          .filter(item => item.selected)
          .reduce((count, item) => count + item.quantity, 0);
      },

      // 优惠券
      couponCode: null,
      appliedCoupon: null,

      setCouponCode: (code) => set({ couponCode: code }),

      applyCoupon: (code) => {
        const upperCode = code.toUpperCase();
        const coupon = AVAILABLE_COUPONS[upperCode];

        if (!coupon) {
          return { success: false, message: 'Invalid coupon code' };
        }

        const subtotal = get().getSelectedCartTotal();
        if (coupon.minPurchase && subtotal < coupon.minPurchase) {
          return {
            success: false,
            message: `Minimum purchase of $${coupon.minPurchase} required for this coupon`,
          };
        }

        set({ couponCode: upperCode, appliedCoupon: coupon });
        return { success: true, message: coupon.description };
      },

      removeCoupon: () => {
        set({ couponCode: null, appliedCoupon: null });
      },

      // 收藏
      favorites: [],

      toggleFavorite: (productId) => {
        const { favorites } = get();
        if (favorites.includes(productId)) {
          set({ favorites: favorites.filter(id => id !== productId) });
        } else {
          set({ favorites: [...favorites, productId] });
        }
      },

      isFavorite: (productId) => {
        return get().favorites.includes(productId);
      },

      // 最近浏览
      recentlyViewed: [],

      addToRecentlyViewed: (productId) => {
        const { recentlyViewed } = get();
        const filtered = recentlyViewed.filter(id => id !== productId);
        set({ recentlyViewed: [productId, ...filtered].slice(0, 20) });
      },

      // 收货地址
      addresses: [],

      addAddress: (address) => {
        const { addresses } = get();
        set({
          addresses: [
            ...addresses,
            { ...address, isDefault: addresses.length === 0 },
          ],
        });
      },

      updateAddress: (id, updates) => {
        set({
          addresses: get().addresses.map(addr =>
            addr.id === id ? { ...addr, ...updates } : addr
          ),
        });
      },

      deleteAddress: (id) => {
        const { addresses } = get();
        const filtered = addresses.filter(addr => addr.id !== id);
        set({
          addresses: filtered.length > 0 && addresses.find(a => a.id === id)?.isDefault
            ? [{ ...filtered[0], isDefault: true }]
            : filtered,
        });
      },

      setDefaultAddress: (id) => {
        set({
          addresses: get().addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        });
      },

      // 货币偏好
      preferredCurrency: 'USD',
      setPreferredCurrency: (currency) => set({ preferredCurrency: currency }),
    }),
    {
      name: 'ecommerce-storage',
    }
  )
);
