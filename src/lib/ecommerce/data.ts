/**
 * 电商 Mock 数据
 * 模拟阿里巴巴海外站的商品和分类数据
 */
import type { Category, Product, Supplier, Banner, Promotion } from './types';

// 主要分类
export const categories: Category[] = [
  {
    id: 'electronics',
    slug: 'electronics',
    name: 'Consumer Electronics',
    icon: '📱',
    children: [
      { id: 'phones', slug: 'phones', name: 'Mobile Phones', icon: '📱' },
      { id: 'tablets', slug: 'tablets', name: 'Tablets', icon: '📟' },
      { id: 'laptops', slug: 'laptops', name: 'Laptops', icon: '💻' },
      { id: 'wearables', slug: 'wearables', name: 'Wearables', icon: '⌚' },
      { id: 'accessories', slug: 'phone-accessories', name: 'Accessories', icon: '🔌' },
    ],
  },
  {
    id: 'fashion',
    slug: 'fashion',
    name: 'Fashion',
    icon: '👗',
    children: [
      { id: 'womens', slug: 'womens-clothing', name: "Women's Clothing", icon: '👗' },
      { id: 'mens', slug: 'mens-clothing', name: "Men's Clothing", icon: '👔' },
      { id: 'shoes', slug: 'shoes', name: 'Shoes', icon: '👟' },
      { id: 'bags', slug: 'bags', name: 'Bags & Luggage', icon: '👜' },
      { id: 'jewelry', slug: 'jewelry', name: 'Jewelry', icon: '💍' },
    ],
  },
  {
    id: 'home',
    slug: 'home-garden',
    name: 'Home & Garden',
    icon: '🏠',
    children: [
      { id: 'furniture', slug: 'furniture', name: 'Furniture', icon: '🪑' },
      { id: 'kitchen', slug: 'kitchen', name: 'Kitchen', icon: '🍳' },
      { id: 'decor', slug: 'home-decor', name: 'Home Decor', icon: '🖼️' },
      { id: 'garden', slug: 'garden', name: 'Garden', icon: '🌿' },
    ],
  },
  {
    id: 'sports',
    slug: 'sports-outdoors',
    name: 'Sports & Outdoors',
    icon: '⚽',
    children: [
      { id: 'fitness', slug: 'fitness', name: 'Fitness', icon: '🏋️' },
      { id: 'camping', slug: 'camping', name: 'Camping', icon: '⛺' },
      { id: 'cycling', slug: 'cycling', name: 'Cycling', icon: '🚴' },
    ],
  },
  {
    id: 'beauty',
    slug: 'beauty-health',
    name: 'Beauty & Health',
    icon: '💄',
    children: [
      { id: 'makeup', slug: 'makeup', name: 'Makeup', icon: '💄' },
      { id: 'skincare', slug: 'skincare', name: 'Skincare', icon: '🧴' },
      { id: 'haircare', slug: 'haircare', name: 'Hair Care', icon: '💇' },
    ],
  },
  {
    id: 'toys',
    slug: 'toys-kids',
    name: 'Toys & Kids',
    icon: '🧸',
    children: [
      { id: 'kids-clothing', slug: 'kids-clothing', name: 'Kids Clothing', icon: '👶' },
      { id: 'toys-games', slug: 'toys-games', name: 'Toys & Games', icon: '🎮' },
    ],
  },
  {
    id: 'automotive',
    slug: 'automotive',
    name: 'Automotive',
    icon: '🚗',
  },
  {
    id: 'industrial',
    slug: 'industrial',
    name: 'Industrial',
    icon: '🏭',
  },
];

// 供应商数据
const suppliers: Supplier[] = [
  {
    id: 'sup-001',
    name: 'TechMart Global',
    avatar: '/suppliers/techmart.jpg',
    verified: true,
    rating: 4.8,
    responseRate: 98,
    transactionVolume: '$1M+',
  },
  {
    id: 'sup-002',
    name: 'Fashion Hub Co.',
    avatar: '/suppliers/fashionhub.jpg',
    verified: true,
    rating: 4.6,
    responseRate: 95,
    transactionVolume: '$500K+',
  },
  {
    id: 'sup-003',
    name: 'HomeStyle Direct',
    avatar: '/suppliers/homestyle.jpg',
    verified: false,
    rating: 4.5,
    responseRate: 90,
    transactionVolume: '$200K+',
  },
];

// 商品数据
export const products: Product[] = [
  {
    id: 'prod-001',
    slug: 'wireless-bluetooth-earbuds-pro',
    name: 'Wireless Bluetooth Earbuds Pro with Active Noise Cancellation',
    description: 'High-quality wireless earbuds with 40-hour battery life, ANC, transparency mode, and premium sound quality. Perfect for music lovers and professionals.',
    price: 79.99,
    originalPrice: 129.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800',
      'https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=800',
    ],
    category: categories[0],
    tags: ['bestseller', 'wireless', 'noise-cancelling'],
    rating: 4.7,
    reviewCount: 12543,
    soldCount: 89500,
    inStock: true,
    minOrder: 2,
    supplier: suppliers[0],
    specifications: [
      {
        name: 'Color',
        options: [
          { value: 'black', label: 'Matte Black', inStock: true },
          { value: 'white', label: 'Pearl White', inStock: true },
          { value: 'blue', label: 'Ocean Blue', inStock: true },
        ],
      },
      {
        name: 'Storage',
        options: [
          { value: '32gb', label: '32GB', priceAdjustment: 0, inStock: true },
          { value: '64gb', label: '64GB', priceAdjustment: 20, inStock: true },
          { value: '128gb', label: '128GB', priceAdjustment: 40, inStock: false },
        ],
      },
    ],
  },
  {
    id: 'prod-002',
    slug: 'smart-watch-series-5',
    name: 'Smart Watch Series 5 - GPS & Cellular',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, cellular connectivity, and water resistance up to 50 meters.',
    price: 299.99,
    originalPrice: 399.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800',
    ],
    category: categories[0],
    tags: ['smart', 'health', 'gps'],
    rating: 4.9,
    reviewCount: 8721,
    soldCount: 45600,
    inStock: true,
    minOrder: 1,
    supplier: suppliers[0],
  },
  {
    id: 'prod-003',
    slug: 'womens-summer-dress',
    name: "Women's Summer Floral Maxi Dress",
    description: 'Elegant floral maxi dress perfect for summer occasions. Made from breathable, lightweight fabric with a flattering silhouette.',
    price: 45.99,
    originalPrice: 69.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    ],
    category: categories[1].children![0],
    tags: ['summer', 'floral', 'casual'],
    rating: 4.5,
    reviewCount: 3241,
    soldCount: 23100,
    inStock: true,
    minOrder: 1,
    supplier: suppliers[1],
  },
  {
    id: 'prod-004',
    slug: 'minimalist-desk-lamp',
    name: 'Minimalist LED Desk Lamp with Wireless Charging',
    description: 'Modern desk lamp with adjustable brightness, wireless phone charging base, and sleek minimalist design. Perfect for home office.',
    price: 59.99,
    originalPrice: 89.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800',
    ],
    category: categories[2],
    tags: ['office', 'led', 'wireless-charging'],
    rating: 4.6,
    reviewCount: 4521,
    soldCount: 18900,
    inStock: true,
    minOrder: 1,
    supplier: suppliers[2],
  },
  {
    id: 'prod-005',
    slug: 'portable-blender-usb',
    name: 'Portable Blender USB Rechargeable 380ml',
    description: 'Compact and powerful portable blender perfect for smoothies, protein shakes, and baby food. BPA-free, dishwasher safe.',
    price: 29.99,
    originalPrice: 39.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800',
      'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800',
    ],
    category: categories[2].children![1],
    tags: ['kitchen', 'portable', 'eco-friendly'],
    rating: 4.4,
    reviewCount: 9876,
    soldCount: 56700,
    inStock: true,
    minOrder: 5,
    supplier: suppliers[2],
  },
  {
    id: 'prod-006',
    slug: 'yoga-mat-premium',
    name: 'Premium Non-Slip Yoga Mat 6mm',
    description: 'High-quality yoga mat with excellent grip, cushioning, and durability. Eco-friendly TPE material. Perfect for yoga, pilates, and floor exercises.',
    price: 34.99,
    originalPrice: 49.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
    ],
    category: categories[3],
    tags: ['yoga', 'fitness', 'eco-friendly'],
    rating: 4.8,
    reviewCount: 15632,
    soldCount: 78900,
    inStock: true,
    minOrder: 10,
    supplier: suppliers[2],
  },
  {
    id: 'prod-007',
    slug: 'gaming-laptop-15',
    name: 'Pro Gaming Laptop 15.6" RTX 4070',
    description: 'High-performance gaming laptop with RTX 4070, 16GB RAM, 1TB SSD, 144Hz display. Perfect for gaming and content creation.',
    price: 1299.99,
    originalPrice: 1599.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800',
    ],
    category: categories[0].children![2],
    tags: ['gaming', 'laptop', 'rtx'],
    rating: 4.7,
    reviewCount: 2341,
    soldCount: 8900,
    inStock: true,
    minOrder: 1,
    supplier: suppliers[0],
  },
  {
    id: 'prod-008',
    slug: 'skincare-set-vitamin-c',
    name: 'Vitamin C Skincare Set - 5 Products',
    description: 'Complete vitamin C skincare routine including cleanser, toner, serum, moisturizer, and eye cream. Brightening and anti-aging formula.',
    price: 69.99,
    originalPrice: 99.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
    ],
    category: categories[4].children![1],
    tags: ['skincare', 'vitamin-c', 'anti-aging'],
    rating: 4.6,
    reviewCount: 5432,
    soldCount: 34500,
    inStock: true,
    minOrder: 3,
    supplier: suppliers[1],
  },
];

// 首页横幅
export const homeBanners: Banner[] = [
  {
    id: 'banner-001',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920',
    mobileImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600',
    link: '/product',
    title: 'Summer Sale Up to 50% OFF',
    subtitle: 'Discover amazing deals on electronics, fashion, and home goods',
  },
  {
    id: 'banner-002',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920',
    mobileImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
    link: '/category/fashion',
    title: 'New Season Fashion',
    subtitle: 'Fresh styles for the modern shopper',
  },
  {
    id: 'banner-003',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920',
    mobileImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600',
    link: '/product/prod-001',
    title: 'Tech Deals',
    subtitle: 'Premium electronics at unbeatable prices',
  },
];

// 促销活动
export const promotions: Promotion[] = [
  {
    id: 'promo-001',
    type: 'flash_sale',
    title: 'Flash Sale',
    description: 'Limited time offers on selected items',
    discount: 30,
    startTime: '2024-01-01T00:00:00Z',
    endTime: '2024-12-31T23:59:59Z',
  },
  {
    id: 'promo-002',
    type: 'new_user',
    title: 'New User Coupon',
    description: 'Get $10 off your first order',
    discount: 10,
    minPurchase: 50,
    startTime: '2024-01-01T00:00:00Z',
    endTime: '2024-12-31T23:59:59Z',
  },
];

// 获取分类下的商品
export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category.slug === categorySlug);
}

// 根据 ID 获取商品
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

// 根据 slug 获取商品
export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

// 搜索商品
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// 获取热门商品
export function getHotProducts(limit: number = 8): Product[] {
  return [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, limit);
}

// 获取推荐商品
export function getRecommendedProducts(limit: number = 8): Product[] {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

// 获取新品
export function getNewProducts(limit: number = 8): Product[] {
  return products.slice(0, limit);
}
