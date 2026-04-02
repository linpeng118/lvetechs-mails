'use client';
import { useLocale } from 'next-intl';
import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/products';

interface ProductRelatedProps {
  products: Product[];
  title?: string;
}

export function ProductRelated({ products, title = 'Related Products' }: ProductRelatedProps) {
  const locale = useLocale();

  if (products.length === 0) return null;

  return (
    <div className="space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} size="medium" />
        ))}
      </div>
    </div>
  );
}
