export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  children?: Category[];
}

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface ProductSpec {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: string[];
  category: Category;
  stock: number;
  minOrder: number;
  maxOrder?: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  variants?: ProductVariant[];
  specs?: ProductSpec;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variants: Record<string, string>;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  province?: string;
  district?: string;
  zip: string;
  postalCode?: string;
  country: string;
  countryCode?: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  product: Product;
  quantity: number;
  variants: Record<string, string>;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop' },
  { id: '2', name: 'Fashion', slug: 'fashion', description: 'Trendy clothing and accessories', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop' },
  { id: '3', name: 'Home & Garden', slug: 'home-garden', description: 'Everything for your home', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=400&fit=crop' },
  { id: '4', name: 'Sports', slug: 'sports', description: 'Sports equipment and gear', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=400&fit=crop' },
  { id: '5', name: 'Beauty', slug: 'beauty', description: 'Beauty and personal care', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop' },
  { id: '6', name: 'Toys & Games', slug: 'toys-games', description: 'Fun toys and games for all ages', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop' },
  { id: '7', name: 'Books', slug: 'books', description: 'Books and literature', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=400&fit=crop' },
  { id: '8', name: 'Automotive', slug: 'automotive', description: 'Car accessories and parts', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Wireless Bluetooth Headphones Pro Max',
    slug: 'wireless-bluetooth-headphones-pro-max',
    description: 'Premium wireless headphones with active noise cancellation, 40-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    price: 89.99,
    originalPrice: 129.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 150,
    minOrder: 1,
    maxOrder: 5,
    rating: 4.5,
    reviewCount: 2847,
    tags: ['bestseller'],
    variants: [
      { name: 'Color', options: ['Black', 'White', 'Silver'] },
    ],
    specs: {
      'Bluetooth Version': '5.2',
      'Battery Life': '40 hours',
      'Noise Cancellation': 'Active (ANC)',
      'Driver Size': '40mm',
      'Weight': '250g',
      'Charging': 'USB-C',
    },
  },
  {
    id: 'p2',
    name: 'Smart Watch Series X - GPS & Health Tracking',
    slug: 'smart-watch-series-x-gps-health-tracking',
    description: 'Advanced smartwatch with GPS, heart rate monitoring, sleep tracking, and 7-day battery life. Compatible with iOS and Android.',
    price: 199.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 80,
    minOrder: 1,
    rating: 4.7,
    reviewCount: 1563,
    tags: ['new'],
    variants: [
      { name: 'Size', options: ['40mm', '44mm'] },
      { name: 'Color', options: ['Black', 'Silver', 'Gold'] },
    ],
    specs: {
      'Display': 'AMOLED',
      'Battery Life': '7 days',
      'Water Resistance': '5ATM',
      'GPS': 'Built-in',
      'Heart Rate': '24/7 Monitoring',
    },
  },
  {
    id: 'p3',
    name: 'Portable Bluetooth Speaker - Waterproof',
    slug: 'portable-bluetooth-speaker-waterproof',
    description: 'Compact and powerful portable speaker with 360-degree sound, IPX7 waterproof rating, and 24-hour playtime. Perfect for outdoor adventures.',
    price: 49.99,
    originalPrice: 69.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 200,
    minOrder: 1,
    rating: 4.3,
    reviewCount: 892,
    tags: ['bestseller'],
    specs: {
      'Bluetooth': '5.0',
      'Battery Life': '24 hours',
      'Waterproof': 'IPX7',
      'Range': '30m',
      'Output': '20W',
    },
  },
  {
    id: 'p4',
    name: 'Mechanical Gaming Keyboard RGB',
    slug: 'mechanical-gaming-keyboard-rgb',
    description: 'Professional gaming keyboard with Cherry MX switches, per-key RGB lighting, and aircraft-grade aluminum frame. Built for speed and precision.',
    price: 129.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 45,
    minOrder: 1,
    rating: 4.8,
    reviewCount: 2104,
    tags: ['bestseller', 'hot'],
    variants: [
      { name: 'Switch', options: ['Red', 'Blue', 'Brown'] },
    ],
    specs: {
      'Switch Type': 'Cherry MX',
      'RGB': 'Per-key customizable',
      'Frame': 'Aluminum',
      'USB': 'USB-C',
      'Anti-ghosting': 'Full N-key',
    },
  },
  {
    id: 'p5',
    name: 'Wireless Gaming Mouse - Ergonomic Design',
    slug: 'wireless-gaming-mouse-ergonomic-design',
    description: 'High-precision wireless gaming mouse with 16000 DPI sensor, programmable buttons, and 70-hour battery life.',
    price: 79.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 120,
    minOrder: 1,
    rating: 4.6,
    reviewCount: 1532,
    tags: ['new'],
    specs: {
      'DPI': 'Up to 16000',
      'Buttons': '6 programmable',
      'Battery': '70 hours',
      'Connectivity': '2.4GHz wireless',
      'Weight': '99g',
    },
  },
  {
    id: 'p6',
    name: 'USB-C Hub 7-in-1 Adapter',
    slug: 'usb-c-hub-7-in-1-adapter',
    description: 'Universal USB-C hub with HDMI 4K, USB 3.0 ports, SD card reader, and 100W power delivery. Essential for modern laptops.',
    price: 39.99,
    originalPrice: 59.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 300,
    minOrder: 1,
    rating: 4.4,
    reviewCount: 567,
    tags: [],
    specs: {
      'Ports': '7-in-1',
      'HDMI': '4K@60Hz',
      'USB 3.0': '3 ports',
      'Power Delivery': '100W',
      'SD Card': 'UHS-I',
    },
  },
  {
    id: 'p7',
    name: '4K Action Camera - Waterproof & WiFi',
    slug: '4k-action-camera-waterproof-wifi',
    description: 'Ultra HD 4K action camera with 170-degree wide-angle lens, waterproof housing, and built-in WiFi for easy sharing.',
    price: 149.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 65,
    minOrder: 1,
    rating: 4.2,
    reviewCount: 421,
    tags: ['new'],
    specs: {
      'Resolution': '4K/30fps',
      'Lens': '170° wide-angle',
      'Waterproof': '30m with housing',
      'WiFi': 'Built-in',
      'Display': '2-inch touchscreen',
    },
  },
  {
    id: 'p8',
    name: 'Premium Wireless Earbuds - True Stereo',
    slug: 'premium-wireless-earbuds-true-stereo',
    description: 'True wireless earbuds with active noise cancellation, transparency mode, and 30-hour total battery with charging case.',
    price: 119.99,
    originalPrice: 159.99,
    currency: 'USD',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=600&fit=crop',
    ],
    category: categories[0],
    stock: 180,
    minOrder: 1,
    rating: 4.6,
    reviewCount: 3421,
    tags: ['bestseller', 'hot'],
    variants: [
      { name: 'Color', options: ['Black', 'White', 'Navy'] },
    ],
    specs: {
      'Battery': '30 hours total',
      'ANC': 'Active Noise Cancellation',
      'Water Resistance': 'IPX4',
      'Driver': '11mm custom',
      'Codecs': 'AAC, aptX',
    },
  },
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category.slug === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(limit?: number): Product[] {
  const result = products.filter(p => p.tags.includes('bestseller'));
  return limit ? result.slice(0, limit) : result;
}

export function getNewProducts(): Product[] {
  return products.filter(p => p.tags.includes('new'));
}

export function getHotProducts(): Product[] {
  return products.filter(p => p.tags.includes('hot'));
}

export const homeBanners = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&h=600&fit=crop',
    title: 'Summer Sale',
    subtitle: 'Up to 50% off on selected items',
    cta: 'Shop Now',
    ctaLink: '/product',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&h=600&fit=crop',
    title: 'New Arrivals',
    subtitle: 'Check out the latest products',
    cta: 'Explore',
    ctaLink: '/product?tag=new',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&h=600&fit=crop',
    title: 'Free Shipping',
    subtitle: 'On orders over $50',
    cta: 'Learn More',
    ctaLink: '/product',
  },
];

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description?.toLowerCase().includes(q) ||
    p.category.name.toLowerCase().includes(q)
  );
}
