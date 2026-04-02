"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { EcommerceHeader } from "@/components/ecommerce";
import { useEcommerceStore } from "@/lib/ecommerce";
import { formatPrice } from "@/lib/ecommerce";
import type { Address, PaymentMethod } from "@/lib/products";
import {
  ChevronLeft,
  MapPin,
  Plus,
  Check,
  CreditCard,
  Truck,
  Shield,
  Lock,
} from "lucide-react";

export default function CheckoutPage() {
  const locale = useLocale();
  const router = useRouter();
  const { items, getCartTotal, addresses, addAddress, clearCart } = useEcommerceStore();

  const [selectedAddress, setSelectedAddress] = useState<string | null>(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || null
  );
  const [selectedPayment, setSelectedPayment] = useState<string>("card");
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [newAddress, setNewAddress] = useState<Partial<Address>>({
    name: "",
    phone: "",
    street: "",
    city: "",
    province: "",
    district: "",
    postalCode: "",
    country: "United States",
    countryCode: "US",
  });

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const discount = 0;
  const total = subtotal + shipping + tax - discount;

  const paymentMethods: PaymentMethod[] = [
    { id: "card", name: "Credit/Debit Card", icon: "💳", enabled: true },
    { id: "paypal", name: "PayPal", icon: "🅿️", enabled: true },
    { id: "apple", name: "Apple Pay", icon: "🍎", enabled: true },
  ];

  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.street) {
      alert("Please fill in all required fields");
      return;
    }
    addAddress({
      id: `addr-${Date.now()}`,
      name: newAddress.name || "",
      phone: newAddress.phone || "",
      street: newAddress.street || "",
      city: newAddress.city || "",
      state: newAddress.province || "",
      zip: newAddress.postalCode || "",
      province: newAddress.province || "",
      district: "",
      postalCode: newAddress.postalCode || "",
      country: newAddress.country || "United States",
      countryCode: newAddress.countryCode || "US",
      isDefault: addresses.length === 0,
    });
    setShowNewAddress(false);
    setNewAddress({
      name: "",
      phone: "",
      street: "",
      city: "",
      province: "",
      district: "",
      postalCode: "",
      country: "United States",
      countryCode: "US",
    });
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select a shipping address");
      return;
    }
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    alert("Order placed successfully! Order confirmation will be sent to your email.");
    clearCart();
    router.push(`/${locale}/user?type=orders`);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        <EcommerceHeader />
        <div className="container mx-auto px-4 py-12 md:py-16 text-center">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
            Your cart is empty
          </h1>
          <Link href={`/${locale}`} className="text-orange-500 hover:underline">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <EcommerceHeader />

      <div className="container mx-auto px-4 py-4 md:py-6">
        <nav className="mb-4 md:mb-6 text-sm hidden sm:block">
          <ol className="flex items-center gap-2 text-gray-500">
            <Link href={`/${locale}/`} className="hover:text-orange-500">
              Home
            </Link>
            <ChevronLeft className="w-4 h-4" />
            <Link href={`/${locale}/cart`} className="hover:text-orange-500">
              Cart
            </Link>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-gray-800">Checkout</span>
          </ol>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-base md:text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  <span className="hidden sm:inline">Shipping Address</span>
                  <span className="sm:hidden">Address</span>
                </h2>
                <button
                  onClick={() => setShowNewAddress(true)}
                  className="flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Add New</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>

              <div className="space-y-3">
                {addresses.map((address) => (
                  <div
                    key={address.id}
                    onClick={() => setSelectedAddress(address.id)}
                    className={`p-3 md:p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedAddress === address.id
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 mt-0.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selectedAddress === address.id
                            ? "border-orange-500 bg-orange-500"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedAddress === address.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-medium text-sm md:text-base">
                            {address.name}
                          </span>
                          {address.isDefault && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded hidden sm:inline">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{address.phone}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {address.street}, {address.city},{" "}
                          {address.province} {address.postalCode}
                        </p>
                        <p className="text-sm text-gray-600 hidden sm:block">
                          {address.country}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {addresses.length === 0 && !showNewAddress && (
                  <div className="text-center py-6 md:py-8 border-2 border-dashed border-gray-300 rounded-lg">
                    <MapPin className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 mb-3 text-sm md:text-base">
                      No shipping addresses saved
                    </p>
                    <button
                      onClick={() => setShowNewAddress(true)}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm md:text-base"
                    >
                      Add Address
                    </button>
                  </div>
                )}
              </div>

              {showNewAddress && (
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t">
                  <h3 className="font-medium text-gray-800 mb-3 md:mb-4 text-sm md:text-base">
                    New Shipping Address
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    <div className="sm:col-span-2 md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={newAddress.name}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, name: e.target.value })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={newAddress.phone}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, phone: e.target.value })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        value={newAddress.street}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, street: e.target.value })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="123 Main Street, Apt 4"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={newAddress.city}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, city: e.target.value })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="New York"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State/Province
                      </label>
                      <input
                        type="text"
                        value={newAddress.province}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            province: e.target.value,
                          })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="NY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP/Postal Code
                      </label>
                      <input
                        type="text"
                        value={newAddress.postalCode}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            postalCode: e.target.value,
                          })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                        placeholder="10001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <select
                        value={newAddress.country}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, country: e.target.value })
                        }
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-sm"
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                        <option>Germany</option>
                        <option>France</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 md:gap-3 mt-4">
                    <button
                      onClick={handleAddAddress}
                      className="flex-1 sm:flex-none px-4 md:px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm md:text-base"
                    >
                      Save Address
                    </button>
                    <button
                      onClick={() => setShowNewAddress(false)}
                      className="flex-1 sm:flex-none px-4 md:px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm md:text-base"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
              <h2 className="text-base md:text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4 md:mb-6">
                <CreditCard className="w-5 h-5 text-orange-500" />
                <span className="hidden sm:inline">Payment Method</span>
                <span className="sm:hidden">Payment</span>
              </h2>

              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`p-3 md:p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedPayment === method.id
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 hover:border-orange-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selectedPayment === method.id
                            ? "border-orange-500 bg-orange-500"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedPayment === method.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <span className="text-xl">{method.icon}</span>
                      <span className="font-medium text-sm md:text-base">
                        {method.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedPayment === "card" && (
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t space-y-3 md:space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-3 md:px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
              <h2 className="text-base md:text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4 md:mb-6">
                <Truck className="w-5 h-5 text-orange-500" />
                <span className="hidden sm:inline">Shipping Method</span>
                <span className="sm:hidden">Shipping</span>
              </h2>

              <div className="space-y-3">
                <div className="p-3 md:p-4 border border-orange-500 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-orange-500 bg-orange-500 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm md:text-base">
                          Standard Shipping
                        </p>
                        <p className="text-xs md:text-sm text-gray-500">
                          5-10 business days
                        </p>
                      </div>
                    </div>
                    <span className="font-medium text-green-600 text-sm md:text-base">
                      {subtotal >= 50 ? "FREE" : "$9.99"}
                    </span>
                  </div>
                </div>

                <div className="p-3 md:p-4 border border-gray-200 rounded-lg opacity-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 shrink-0" />
                      <div>
                        <p className="font-medium text-sm md:text-base">
                          Express Shipping
                        </p>
                        <p className="text-xs md:text-sm text-gray-500">
                          2-5 business days
                        </p>
                      </div>
                    </div>
                    <span className="font-medium text-sm md:text-base">
                      $14.99
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 sticky top-20">
              <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4 md:mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 md:space-y-4 mb-4 md:mb-6 max-h-48 md:max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${JSON.stringify(item.variants)}`} className="flex gap-3">
                    <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-gray-500 text-white text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-2">
                        {item.product.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatPrice(item.product.price, item.product.currency)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 md:space-y-3 border-t pt-3 md:pt-4">
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, "USD")}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-600">
                    {shipping === 0 ? "FREE" : formatPrice(shipping, "USD")}
                  </span>
                </div>
                <div className="hidden sm:flex justify-between text-gray-600 text-sm">
                  <span>Tax</span>
                  <span>{formatPrice(tax, "USD")}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 text-sm">
                    <span>Discount</span>
                    <span>-{formatPrice(discount, "USD")}</span>
                  </div>
                )}
                <div className="border-t pt-2 md:pt-3 flex justify-between text-base md:text-lg font-bold">
                  <span>Total</span>
                  <span className="text-orange-500">
                    {formatPrice(total, "USD")}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing || !selectedAddress}
                className="w-full mt-4 md:mt-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm md:text-base"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Place Order
                  </>
                )}
              </button>

              <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t space-y-2 md:space-y-3">
                <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                  <Shield className="w-4 h-4 md:w-5 md:h-5 text-green-500 shrink-0" />
                  <span>Buyer protection included</span>
                </div>
                <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                  <Lock className="w-4 h-4 md:w-5 md:h-5 text-blue-500 shrink-0" />
                  <span>SSL encrypted checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
