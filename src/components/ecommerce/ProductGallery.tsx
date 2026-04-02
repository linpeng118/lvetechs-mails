'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import type { Product } from '@/lib/products';

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      setSelectedIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
    } else if (distance < -minSwipeDistance) {
      setSelectedIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
    }
  };

  const handlePrev = () => setSelectedIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  const handleNext = () => setSelectedIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));

  return (
    <div className="space-y-3 md:space-y-4">
      <div
        className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden group cursor-zoom-in"
        onClick={() => setIsZoomed(true)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <Image
          src={product.images[selectedIndex]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute top-3 right-3 md:top-4 md:right-4 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
          <ZoomIn className="w-5 h-5 text-gray-700" />
        </div>

        {product.images.length > 1 && (
          <>
            <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg sm:hidden touch-manipulation">
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg sm:hidden touch-manipulation">
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </>
        )}

        {product.originalPrice && (
          <div className="absolute top-3 left-3 md:top-4 md:left-4">
            <span className="bg-red-500 text-white text-xs md:text-sm font-bold px-2 md:px-3 py-1 md:py-1.5 rounded-lg">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          </div>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 sm:hidden">
          <span className="bg-black/50 text-white text-xs px-3 py-1 rounded-full">
            {selectedIndex + 1} / {product.images.length}
          </span>
        </div>
      </div>

      {product.images.length > 1 && (
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all snap-start ${
                index === selectedIndex
                  ? 'border-orange-500 ring-2 ring-orange-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Image src={image} alt={`${product.name} - ${index + 1}`} fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}

      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center cursor-zoom-out p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button onClick={() => setIsZoomed(false)} className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10">
            ✕
          </button>
          <div className="relative w-full max-w-lg md:max-w-2xl aspect-square" onClick={(e) => e.stopPropagation()}>
            <Image src={product.images[selectedIndex]} alt={product.name} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          {product.images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
