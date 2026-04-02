'use client';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/products';
import { formatPrice } from '@/lib/ecommerce';
import { ChevronRight, Flame, Zap, TrendingUp, Sparkles } from 'lucide-react';

interface ProductSectionProps {
  products: Product[];
  title: string;
  subtitle?: string;
  icon?: 'flash' | 'hot' | 'new' | 'recommended';
  linkText?: string;
  linkHref?: string;
}

const icons = {
  flash: Flame,
  hot: TrendingUp,
  new: Sparkles,
  recommended: Zap,
};

const iconColors = {
  flash: 'text-red-500 bg-red-50',
  hot: 'text-orange-500 bg-orange-50',
  new: 'text-green-500 bg-green-50',
  recommended: 'text-blue-500 bg-blue-50',
};

export function ProductSection({ products, title, subtitle, icon = 'recommended', linkText = 'View All', linkHref = '/product' }: ProductSectionProps) {
  const locale = useLocale();
  const Icon = icons[icon];
  const colorClass = iconColors[icon];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${colorClass}`}>
            <Icon className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-900">{title}</h2>
            {subtitle && <p className="text-sm text-gray-500 hidden sm:block">{subtitle}</p>}
          </div>
        </div>
        <Link
          href={`/${locale}${linkHref}`}
          className="flex items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors"
        >
          {linkText}
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} size="medium" />
        ))}
      </div>
    </div>
  );
}

export interface FlashSaleSectionProps {
  products: Product[];
}

export function FlashSaleSection({ products }: FlashSaleSectionProps) {
  const locale = useLocale();

  return (
    <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Flash Sale</h2>
            <p className="text-white/80 text-sm">Limited time offers!</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.slice(0, 4).map((product) => (
          <Link
            key={product.id}
            href={`/${locale}/product/${product.slug}`}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="relative aspect-square bg-gray-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                -{Math.round((1 - product.price / (product.originalPrice || product.price * 1.3)) * 100)}%
              </div>
            </div>
            <div className="p-3">
              <p className="text-gray-900 font-bold text-lg">{formatPrice(product.price, product.currency)}</p>
              {product.originalPrice && (
                <p className="text-gray-400 line-through text-sm">{formatPrice(product.originalPrice, product.currency)}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function HotProductsSection({ products }: { products: Product[] }) {
  return (
    <ProductSection
      products={products}
      title="Hot Products"
      subtitle="Most popular this week"
      icon="hot"
    />
  );
}

export function NewArrivalsSection({ products }: { products: Product[] }) {
  return (
    <ProductSection
      products={products}
      title="New Arrivals"
      subtitle="Just landed"
      icon="new"
    />
  );
}