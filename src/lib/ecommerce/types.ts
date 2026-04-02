/**
 * 海外电商核心数据类型
 * 参考阿里巴巴海外站功能模块
 */

// 商品分类
export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
  children?: Category[];
  image?: string;
}

// 商品基础信息
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: string[];
  category: Category;
  tags: string[];
  rating: number;
  reviewCount: number;
  soldCount: number;
  inStock: boolean;
  minOrder: number;
  supplier?: Supplier;
  specifications?: Specification[];
  reviews?: Review[];
}

// 供应商信息
export interface Supplier {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  responseRate: number;
  transactionVolume: string;
}

// 商品规格
export interface Specification {
  name: string;
  options: SpecificationOption[];
}

export interface SpecificationOption {
  value: string;
  label: string;
  priceAdjustment?: number;
  inStock?: boolean;
}

// 商品评价
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  content: string;
  images?: string[];
  date: string;
  variant?: string;
  helpful: number;
}

// 购物车项
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedSpecs: Record<string, string>;
  selected?: boolean;
}

// 收货地址
export interface Address {
  id: string;
  name: string;
  phone: string;
  country: string;
  countryCode: string;
  province: string;
  city: string;
  district: string;
  street: string;
  postalCode: string;
  isDefault: boolean;
}

// 订单信息
export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

// 支付方式
export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
}

// 促销活动
export interface Promotion {
  id: string;
  type: 'flash_sale' | 'coupon' | 'bundle' | 'new_user';
  title: string;
  description?: string;
  discount?: number;
  minPurchase?: number;
  startTime: string;
  endTime: string;
  products?: Product[];
}

// 搜索和筛选
export interface SearchFilters {
  keyword?: string;
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  shipping?: 'free' | 'express';
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'sales' | 'rating' | 'newest';
  page?: number;
  pageSize?: number;
}

// 搜索结果
export interface SearchResult {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 横幅广告
export interface Banner {
  id: string;
  image: string;
  mobileImage?: string;
  link?: string;
  title?: string;
  subtitle?: string;
  alt?: string;
}

// 货币格式化
export const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CNY: '¥',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  INR: '₹',
  BRL: 'R$',
  RUB: '₽',
};

// 默认货币
export const DEFAULT_CURRENCY = 'USD';

// 获取货币符号
export function getCurrencySymbol(currency: string): string {
  return currencySymbols[currency] || currency;
}

// 格式化价格
export function formatPrice(price: number, currency: string = DEFAULT_CURRENCY): string {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${price.toFixed(2)}`;
}

// 计算折扣百分比
export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  if (originalPrice <= 0) return 0;
  return Math.round((1 - currentPrice / originalPrice) * 100);
}
