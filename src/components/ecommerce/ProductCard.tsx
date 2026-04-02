'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useEcommerceStore, formatPrice, calculateDiscount } from '@/lib/ecommerce';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  showActions?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function ProductCard({ product, showActions = true, size = 'medium' }: ProductCardProps) {
  const locale = useLocale();
  const { addToCart, toggleFavorite, isFavorite } = useEcommerceStore();
  const isFav = isFavorite(product.id);
  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;
  const [showAddedToast, setShowAddedToast] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.minOrder, {});
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2000);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const cardSizes = {
    small: { image: 140, title: 'text-xs', price: 'text-sm' },
    medium: { image: 180, title: 'text-sm', price: 'text-base' },
    large: { image: 280, title: 'text-base', price: 'text-lg' },
  };

  const { image: imgH, title, price } = cardSizes[size];

  return (
    <Link href={`/${locale}/product/${product.slug}`} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative overflow-hidden" style={{ height: imgH }}>
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 md:px-2 md:py-1 rounded">-{discount}%</span>
        )}
        {product.tags.includes('bestseller') && (
          <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 md:px-2 md:py-1 rounded">Best Seller</span>
        )}
        {showActions && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 md:gap-3">
            <button
              onClick={handleToggleFavorite}
              className={`p-2 md:p-3 rounded-full transition-colors ${isFav ? 'bg-red-500 text-white' : 'bg-white text-gray-800 hover:bg-orange-500 hover:text-white'}`}
            >
              <Heart className={`w-4 h-4 md:w-5 md:h-5 ${isFav ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleAddToCart}
              className={`p-2 md:p-3 rounded-full transition-colors ${showAddedToast ? 'bg-green-500 text-white' : 'bg-orange-500 text-white hover:bg-orange-600'}`}
            >
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        )}
      </div>
      <div className="p-2 md:p-4">
        <p className="text-xs text-gray-500 mb-1 truncate">{product.category.name}</p>
        <h3 className={`${title} font-medium text-gray-800 line-clamp-2 mb-2 min-h-8 md:min-h-10`}>{product.name}</h3>
        <div className="flex items-center gap-1 md:gap-2 mb-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs md:text-sm text-gray-500">({product.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-baseline gap-1 md:gap-2">
          <span className={`${price} font-bold text-orange-500`}>{formatPrice(product.price, product.currency)}</span>
          {product.originalPrice && (
            <span className="text-xs md:text-sm text-gray-400 line-through">{formatPrice(product.originalPrice, product.currency)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
