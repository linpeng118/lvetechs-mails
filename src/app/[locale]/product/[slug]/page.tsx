"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { EcommerceHeader } from "@/components/ecommerce";
import { ProductGallery } from "@/components/ecommerce/ProductGallery";
import { ProductInfo } from "@/components/ecommerce/ProductInfo";
import { ProductSpecs } from "@/components/ecommerce/ProductSpecs";
import { ProductReviews } from "@/components/ecommerce/ProductReviews";
import { ProductRelated } from "@/components/ecommerce/ProductRelated";
import { getProductBySlug, getFeaturedProducts } from "@/lib/products";
import { useEcommerceStore } from "@/lib/ecommerce";
import { useLocale } from "next-intl";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
  images?: string[];
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = useLocale();
  const slug = params?.slug as string;

  const { addToCart, addToRecentlyViewed } = useEcommerceStore();

  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<
    "description" | "specs" | "reviews"
  >("description");

  const product = useMemo(() => getProductBySlug(slug), [slug]);
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return getFeaturedProducts(6).filter((p) => p.id !== product.id);
  }, [product]);

  const finalPrice = useMemo(() => {
    if (!product) return 0;
    let price = product.price;
    if (product.specs) {
      Object.entries(product.specs).forEach(([key, value]) => {
        // specs are displayed in ProductSpecs component
      });
    }
    return price;
  }, [product, selectedSpecs]);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
    }
  }, [product, addToRecentlyViewed]);

  const handleSpecChange = (specName: string, value: string) => {
    setSelectedSpecs((prev) => ({ ...prev, [specName]: value }));
  };

  const handleAddToCart = () => {
    if (!product) return;
    const qty = Math.max(quantity, product.minOrder);
    addToCart(product, qty, selectedSpecs);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push(`/${locale}/cart`);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        <EcommerceHeader />
        <div className="container mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-500 mb-6 md:mb-8 text-sm md:text-base">
            Sorry, we could not find the product you are looking for.
          </p>
          <Link
            href={`/${locale}`}
            className="inline-block px-5 md:px-6 py-2.5 md:py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm md:text-base"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const mockReviews: Review[] = [
    {
      id: "rev-1",
      author: "Sarah Johnson",
      rating: 5,
      date: "2024-12-15",
      title: "Excellent product!",
      content: "Absolutely love this product! The quality exceeded my expectations.",
      images: [
        "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400",
      ],
      helpful: 42,
    },
    {
      id: "rev-2",
      author: "Michael Chen",
      rating: 5,
      date: "2024-12-10",
      title: "Great value",
      content: "Great value for money. Works perfectly and the build quality is top-notch.",
      images: [],
      helpful: 28,
    },
    {
      id: "rev-3",
      author: "Emma Wilson",
      rating: 4,
      date: "2024-12-05",
      title: "Good product overall",
      content: "Good product overall. The only minor issue is that the setup took a bit longer than expected.",
      images: [
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      ],
      helpful: 15,
    },
    {
      id: "rev-4",
      author: "David Kim",
      rating: 5,
      date: "2024-11-28",
      title: "Perfect!",
      content: "Perfect for my needs. The design is sleek and modern.",
      images: [],
      helpful: 35,
    },
    {
      id: "rev-5",
      author: "Lisa Anderson",
      rating: 4,
      date: "2024-11-20",
      title: "Solid product",
      content: "Solid product with good features. A bit pricey but worth it.",
      images: [],
      helpful: 22,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <EcommerceHeader />
      <main className="container mx-auto px-4 py-4 md:py-6">
        <div className="bg-white rounded-xl md:rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 p-4 md:p-6 lg:p-10">
            <div className="lg:sticky lg:top-20 lg:self-start">
              <ProductGallery product={product} />
            </div>
            <div>
              <ProductInfo
                product={product}
                selectedSpecs={selectedSpecs}
                finalPrice={finalPrice}
                quantity={quantity}
                onQuantityChange={setQuantity}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            </div>
          </div>
        </div>

        {product.variants && product.variants.length > 0 && (
          <div className="mt-6 md:mt-8 bg-white rounded-xl md:rounded-2xl shadow-sm p-4 md:p-6 lg:p-10">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">
              Select Options
            </h2>
            <ProductSpecs
              product={product}
            />
          </div>
        )}

        <div className="mt-6 md:mt-8 bg-white rounded-xl md:rounded-2xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex gap-4 md:gap-8 px-4 md:px-6 overflow-x-auto">
              {(["description", "specs", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={
                    "py-3 md:py-4 text-sm md:text-base font-semibold border-b-2 transition-colors whitespace-nowrap " +
                    (selectedTab === tab
                      ? "border-orange-500 text-orange-500"
                      : "border-transparent text-gray-500 hover:text-gray-700")
                  }
                >
                  {tab === "description"
                    ? "Description"
                    : tab === "specs"
                      ? "Specifications"
                      : `Reviews (${mockReviews.length})`}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 md:p-6 lg:p-10">
            {selectedTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-sm md:text-lg">
                  {product.description}
                </p>
                <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  <div className="bg-gray-50 rounded-xl p-4 md:p-5 text-center">
                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-xl md:text-2xl">V</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm md:text-base">
                      Premium Quality
                    </h4>
                    <p className="text-xs md:text-sm text-gray-500">
                      Made with high-grade materials for durability
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 md:p-5 text-center">
                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xl md:text-2xl">*</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm md:text-base">
                      Fast Shipping
                    </h4>
                    <p className="text-xs md:text-sm text-gray-500">
                      Express delivery available worldwide
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 md:p-5 text-center hidden md:block">
                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-xl md:text-2xl">R</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm md:text-base">
                      Easy Returns
                    </h4>
                    <p className="text-xs md:text-sm text-gray-500">
                      30-day hassle-free return policy
                    </p>
                  </div>
                </div>
              </div>
            )}
            {selectedTab === "specs" && product.specs && (
              <div className="space-y-4 md:space-y-6">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100 text-sm">
                      <dt className="text-gray-500">{key}</dt>
                      <dd className="text-gray-900 font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {selectedTab === "reviews" && (
              <ProductReviews
                productId={product.id}
                reviews={mockReviews}
                averageRating={product.rating}
                totalReviews={product.reviewCount}
              />
            )}
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          <ProductRelated products={relatedProducts} />
        </div>

        <div className="mt-8 md:mt-12 text-center py-8 md:py-12">
          <p className="text-gray-400 text-sm">
            Keep exploring our store to discover more amazing products
          </p>
          <Link
            href={`/${locale}`}
            className="inline-block mt-3 md:mt-4 px-5 md:px-6 py-2.5 md:py-3 border-2 border-orange-500 text-orange-500 rounded-lg font-medium hover:bg-orange-50 transition-colors text-sm md:text-base"
          >
            Continue Shopping
          </Link>
        </div>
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
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Track Your Order
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Returns and Refunds
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                About Us
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Press
                  </a>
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
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">
                Stay Connected
              </h4>
              <div className="flex gap-2 md:gap-4 mb-3 md:mb-4">
                <a
                  href="#"
                  className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  FB
                </a>
                <a
                  href="#"
                  className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  IG
                </a>
              </div>
              <p className="text-xs md:text-sm text-gray-400">
                Subscribe to our newsletter
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 md:pt-8 text-center text-xs md:text-sm text-gray-400">
            <p>2024 LveTech Mall. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
