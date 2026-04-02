"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import {
  EcommerceHeader,
  BannerCarousel,
  CategoryGrid,
  FlashSaleSection,
  HotProductsSection,
  NewArrivalsSection,
} from "@/components/ecommerce";
import {
  categories,
  homeBanners,
  products,
  getHotProducts,
  getFeaturedProducts,
  getNewProducts,
} from "@/lib/products";

export default function EcommerceHomePage() {
  const locale = useLocale();
  const hotProducts = getHotProducts().slice(0, 8);
  const recommendedProducts = getFeaturedProducts().slice(0, 8);
  const newProducts = getNewProducts().slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <EcommerceHeader />

      <main>
        <div className="container mx-auto px-3 md:px-4 py-4 md:py-6">
          <BannerCarousel
            banners={homeBanners}
            autoPlay={true}
            interval={5000}
          />
        </div>

        <FlashSaleSection products={products.slice(0, 5)} />

        <div className="container mx-auto px-4">
          <CategoryGrid
            categories={categories}
            title="Shop by Category"
          />
        </div>

        <HotProductsSection products={hotProducts} />

        <div className="container mx-auto px-4">
          <div className="my-8 md:my-12 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="relative h-40 sm:h-48 md:h-56 rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1491553895911-0055uj8d53fa?w=800"
                alt="Electronics"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center p-4 sm:p-6 md:p-8">
                <div className="text-white">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                    Electronics Deals
                  </h3>
                  <p className="text-white/80 mb-3 sm:mb-4 text-sm sm:text-base hidden sm:block">
                    Up to 40% off on selected items
                  </p>
                  <Link
                    href={`/${locale}`}
                    className="px-4 sm:px-6 py-2 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative h-40 sm:h-48 md:h-56 rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                alt="Fashion"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center p-4 sm:p-6 md:p-8">
                <div className="text-white">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                    Fashion Forward
                  </h3>
                  <p className="text-white/80 mb-3 sm:mb-4 text-sm sm:text-base hidden sm:block">
                    New season styles at amazing prices
                  </p>
                  <Link
                    href={`/${locale}`}
                    className="px-4 sm:px-6 py-2 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <NewArrivalsSection products={newProducts} />

        <div className="container mx-auto px-4">
          <section className="py-8 md:py-12">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-800">
              Recommended For You
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {recommendedProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/${locale}/product/${product.slug}`}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all block"
                >
                  <div className="relative h-36 sm:h-44 md:h-48">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    {product.tags.includes("bestseller") && (
                      <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                        Best Seller
                      </span>
                    )}
                  </div>
                  <div className="p-3 md:p-4">
                    <p className="text-xs text-gray-500 mb-1 truncate">
                      {product.category.name}
                    </p>
                    <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 mb-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-xs sm:text-sm ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="text-xs text-gray-500">
                        ({product.reviewCount})
                      </span>
                    </div>
                    <p className="text-sm sm:text-base md:text-lg font-bold text-orange-500">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <section className="bg-white py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  icon: "🚚",
                  title: "Free Shipping",
                  desc: "On orders over $50",
                },
                {
                  icon: "🔒",
                  title: "Secure Payment",
                  desc: "100% secure checkout",
                },
                {
                  icon: "↩️",
                  title: "Easy Returns",
                  desc: "30-day return policy",
                },
                {
                  icon: "💬",
                  title: "24/7 Support",
                  desc: "Dedicated customer service",
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl md:text-3xl">{item.icon}</span>
                  </div>
                  <h4 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">
                    {item.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                Customer Service
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Track Your Order
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Returns & Refunds
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                About Us
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Affiliate Program
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                Shop
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li>
                  <Link
                    href={`/${locale}`}
                    className="hover:text-white transition-colors"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}`}
                    className="hover:text-white transition-colors"
                  >
                    Flash Sale
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}`}
                    className="hover:text-white transition-colors"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Gift Cards
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                Stay Connected
              </h4>
              <div className="flex gap-2 md:gap-4 mb-3 md:mb-4">
                {["📱", "📷", "🐦"].map((icon, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
                  >
                    <span>{icon}</span>
                  </Link>
                ))}
              </div>
              <p className="text-xs md:text-sm text-gray-400">
                Subscribe to our newsletter
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 md:pt-8 text-center text-xs md:text-sm text-gray-400">
            <p>&copy; 2024 LveTech Mall. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
