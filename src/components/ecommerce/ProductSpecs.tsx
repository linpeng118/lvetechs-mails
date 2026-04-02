'use client';
import type { Product } from '@/lib/products';

interface ProductSpecsProps {
  product: Product;
}

export function ProductSpecs({ product }: ProductSpecsProps) {
  const specs = product.specs || {};

  if (Object.keys(specs).length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Specifications</h3>
      <dl className="space-y-3">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="flex justify-between py-2 border-b border-gray-100">
            <dt className="text-gray-500">{key}</dt>
            <dd className="text-gray-900 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
