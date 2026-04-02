'use client';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  cta?: string;
  ctaLink?: string;
}

interface BannerCarouselProps {
  banners?: Banner[];
  autoPlay?: boolean;
  interval?: number;
}

const defaultBanners: Banner[] = [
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

export function BannerCarousel({ banners = defaultBanners, autoPlay = true, interval = 5000 }: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const locale = useLocale();

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  }, [banners.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  }, [banners.length]);

  useEffect(() => {
    if (!autoPlay || isPaused || banners.length <= 1) return;

    const timer = setInterval(handleNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, handleNext, banners.length]);

  if (banners.length === 0) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div
      className="relative w-full h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <Link href={`/${locale}${currentBanner.ctaLink || ''}`} className="block w-full h-full">
        <div className="relative w-full h-full">
          <Image
            src={currentBanner.image}
            alt={currentBanner.title}
            fill
            className="object-cover transition-opacity duration-500"
            priority={currentIndex === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 md:px-12 max-w-xl">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-4 drop-shadow-lg">
                {currentBanner.title}
              </h2>
              {currentBanner.subtitle && (
                <p className="text-white/90 text-sm md:text-lg mb-4 md:mb-6 drop-shadow">
                  {currentBanner.subtitle}
                </p>
              )}
              {currentBanner.cta && (
                <button className="px-6 md:px-8 py-2 md:py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors shadow-lg text-sm md:text-base">
                  {currentBanner.cta}
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>

      {banners.length > 1 && (
        <>
          <button
            onClick={(e) => { e.preventDefault(); handlePrev(); }}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/80 hover:bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-800" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); handleNext(); }}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/80 hover:bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-800" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={(e) => { e.preventDefault(); setCurrentIndex(index); }}
                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-white w-6 md:w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
