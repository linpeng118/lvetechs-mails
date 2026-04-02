'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  Heart,
  Share2,
  Shield,
  Truck,
  RotateCcw,
  CheckCircle,
  MessageCircle,
  Star,
} from 'lucide-react';
import type { Product } from '@/lib/products';
import { useEcommerceStore, formatPrice, calculateDiscount } from '@/lib/ecommerce';

interface ProductInfoProps {
  product: Product;
  selectedSpecs: Record<string, string>;
  finalPrice: number;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

export function ProductInfo({
  product,
  selectedSpecs,
  finalPrice,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
}: ProductInfoProps) {
  const t = useTranslations('Ecommerce.product');
  const locale = useLocale();
  const { toggleFavorite, isFavorite } = useEcommerceStore();
  const [showAddedToast, setShowAddedToast] = useState(false);

  const isFav = isFavorite(product.id);
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleAddToCart = () => {
    onAddToCart();
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2000);
  };

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const percent = star === 5 ? 75 : star === 4 ? 15 : star === 3 ? 6 : star === 2 ? 2 : 2;
    return { star, percent };
  });

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500">
        <a href={`/${locale}`} className="hover:text-orange-500">
          Home
        </a>
        <span className="mx-2">/</span>
        <a href={`/${locale}`} className="hover:text-orange-500">
          {product.category.name}
        </a>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.name}</span>
      </nav>

      {/* Title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
          {product.name}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {product.tags.includes('bestseller') && (
            <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded">
              Best Seller
            </span>
          )}
          {product.tags.includes('new') && (
            <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded">
              New Arrival
            </span>
          )}
          {product.tags.includes('hot') && (
            <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded">
              Hot Sale
            </span>
          )}
        </div>
      </div>

      {/* Rating & Sales */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="ml-1 font-semibold text-gray-900">{product.rating}</span>
        </div>
        <a href="#reviews" className="text-gray-500 hover:text-orange-500">
          {product.reviewCount.toLocaleString()} reviews
        </a>
      </div>

      {/* Price */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-5 space-y-2">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-red-500">
            {formatPrice(finalPrice, product.currency)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xl text-gray-400 line-through">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
              <span className="bg-red-500 text-white text-sm font-bold px-2 py-0.5 rounded">
                Save {discount}%
              </span>
            </>
          )}
        </div>
        <p className="text-sm text-gray-500">
          Tax included. Free shipping on orders over $50
        </p>
      </div>

      {/* Selected Specifications Summary */}
      {Object.keys(selectedSpecs).length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-2">Selected Options:</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(selectedSpecs).map(([key, value]) => (
              <span
                key={key}
                className="bg-white border border-gray-200 text-sm px-3 py-1 rounded-full"
              >
                <span className="text-gray-500">{key}:</span> {value}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>
        <div className="flex items-center">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="px-4 py-2 border border-gray-300 rounded-l-lg hover:bg-gray-100 transition-colors"
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => onQuantityChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 py-2 border-y border-gray-300 text-center focus:outline-none focus:ring-2 focus:ring-orange-500"
            min={1}
          />
          <button
            onClick={() => onQuantityChange(quantity + 1)}
            className="px-4 py-2 border border-gray-300 rounded-r-lg hover:bg-gray-100 transition-colors"
          >
            +
          </button>
          <span className="ml-4 text-sm text-gray-500">
            {product.minOrder > 1 && `MOQ: ${product.minOrder} pcs`}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={handleAddToCart}
          className="flex-1 min-w-[160px] py-4 px-8 border-2 border-orange-500 text-orange-500 font-semibold rounded-xl hover:bg-orange-50 transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {t('addToCart')}
        </button>
        <button
          onClick={onBuyNow}
          className="flex-1 min-w-[160px] py-4 px-8 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          {t('buyNow')}
        </button>
        <button
          onClick={handleToggleFavorite}
          className={`p-4 rounded-xl border-2 transition-colors ${
            isFav
              ? 'border-red-500 bg-red-50 text-red-500'
              : 'border-gray-300 hover:border-red-300 hover:bg-red-50'
          }`}
        >
          <Heart className={`w-6 h-6 ${isFav ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={handleShare}
          className="p-4 rounded-xl border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors"
        >
          <Share2 className="w-6 h-6" />
        </button>
      </div>

      {/* Added to Cart Toast */}
      {showAddedToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce z-50">
          <CheckCircle className="w-5 h-5 text-green-400" />
          {t('addedToCart')}
        </div>
      )}

      {/* Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Shield className="w-5 h-5 text-green-500" />
          <span>{t('securePayment')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Truck className="w-5 h-5 text-blue-500" />
          <span>{t('fastShipping')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <RotateCcw className="w-5 h-5 text-orange-500" />
          <span>{t('easyReturns')}</span>
        </div>
      </div>
    </div>
  );
}
