"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { EcommerceHeader } from "@/components/ecommerce";
import { useEcommerceStore } from "@/lib/ecommerce";
import { formatPrice } from "@/lib/ecommerce";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  ArrowLeft,
  Truck,
  Shield,
  Check,
  X,
  Tag,
} from "lucide-react";

export default function CartPage() {
  const t = useTranslations("Ecommerce.items");
  const locale = useLocale();

  const {
    items,
    selectedItems,
    updateQuantity,
    removeItem,
    clearCart,
    getCartTotal,
    getCartItemCount,
    getSelectedCartTotal,
    getSelectedCartItemCount,
    toggleCartItemSelection,
    selectAllCartItems,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    toggleFavorite,
    isFavorite,
  } = useEcommerceStore();

  const [promoCode, setPromoCode] = useState(() => appliedCoupon?.code || "");
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const subtotal = getCartTotal();
  const selectedSubtotal =
    getSelectedCartItemCount() > 0 ? getSelectedCartTotal() : subtotal;
  const shipping = selectedSubtotal >= 50 ? 0 : 9.99;
  const tax = selectedSubtotal * 0.08;

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "percentage") {
      discount = selectedSubtotal * (appliedCoupon.discountValue / 100);
    } else {
      discount = Math.min(appliedCoupon.discountValue, selectedSubtotal);
    }
  }

  const total = selectedSubtotal + shipping + tax - discount;
  const selectedCount = getSelectedCartItemCount();
  const selectedSet = new Set(selectedItems);
  const allSelected =
    items.length > 0 && items.every((item) => {
      const key = `${item.product.id}-${JSON.stringify(item.variants)}`;
      return selectedSet.has(key);
    });
  const someSelected =
    items.some((item) => {
      const key = `${item.product.id}-${JSON.stringify(item.variants)}`;
      return selectedSet.has(key);
    }) && !allSelected;

  const handleApplyPromo = () => {
    if (!promoCode.trim()) {
      setCouponMessage({ type: "error", text: "Please enter a coupon code" });
      return;
    }
    const result = applyCoupon(promoCode);
    setCouponMessage({
      type: result ? "success" : "error",
      text: result ? result.description : "Invalid coupon code",
    });
    setTimeout(() => setCouponMessage(null), 3000);
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setPromoCode("");
    setCouponMessage(null);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        <EcommerceHeader />
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 bg-orange-50 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 md:w-16 md:h-16 text-orange-300" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
              {t("empty")}
            </h1>
            <p className="text-gray-500 mb-8 text-sm md:text-base">
              {t("emptyDesc")}
            </p>
            <Link
              href={`/${locale}/`}
              className="inline-block px-6 md:px-8 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              {t("continueShopping")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-28 md:pb-8">
      <EcommerceHeader />

      <div className="container mx-auto px-4 py-4 md:py-6">
        <nav className="mb-4 md:mb-6 text-sm">
          <ol className="flex items-center gap-2 text-gray-500">
            <Link href={`/${locale}/`} className="hover:text-orange-500">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-800">{t("title")}</span>
          </ol>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          {t("title")}{" "}
          <span className="text-base font-normal text-gray-500">
            ({t("items", { count: getCartItemCount() })})
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-3 md:p-4 flex items-center gap-3 md:gap-4">
              <button
                onClick={() => selectAllCartItems(!allSelected)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${
                  allSelected
                    ? "bg-orange-500 border-orange-500"
                    : someSelected
                      ? "bg-orange-500/50 border-orange-500"
                      : "border-gray-300 hover:border-orange-400"
                }`}
              >
                {(allSelected || someSelected) && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </button>
              <span className="text-sm font-medium text-gray-700">
                {allSelected ? t("deselectAll") : t("selectAll")}
              </span>
              {selectedCount > 0 && (
                <span className="text-sm text-gray-500 ml-auto">
                  ({t("selected", { count: selectedCount })})
                </span>
              )}
            </div>

            {items.map((item) => {
              const itemTotal = item.product.price * item.quantity;
              const isFav = isFavorite(item.product.id);
              const itemKey = `${item.product.id}-${JSON.stringify(item.variants)}`;
              const isSelected = selectedSet.has(itemKey);

              return (
                <div
                  key={itemKey}
                  className={`bg-white rounded-xl shadow-sm p-3 md:p-4 transition-all ${
                    !isSelected ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex gap-3 md:gap-4">
                    <button
                      onClick={() => toggleCartItemSelection(itemKey)}
                      className={`w-5 h-5 mt-1 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-orange-500 border-orange-500"
                          : "border-gray-300 hover:border-orange-400"
                      }`}
                    >
                      {isSelected && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </button>

                    <Link
                      href={`/${locale}/product/${item.product.slug}`}
                      className="shrink-0"
                    >
                      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-gray-100">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                        {item.quantity > 1 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-gray-800 text-white text-xs rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/${locale}/product/${item.product.slug}`}
                            className="font-medium text-gray-800 hover:text-orange-500 line-clamp-2 text-sm md:text-base"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            {item.product.category.name}
                          </p>
                          {Object.keys(item.variants).length > 0 && (
                            <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                              {Object.entries(item.variants)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(", ")}
                            </p>
                          )}
                          <p className="text-sm font-bold text-orange-500 mt-1 sm:hidden">
                            {formatPrice(item.product.price, item.product.currency)}
                          </p>
                        </div>
                        <div className="hidden sm:block text-right shrink-0">
                          <span className="text-base font-bold text-orange-500">
                            {formatPrice(
                              item.product.price,
                              item.product.currency
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, Math.max(1, item.quantity - 1), item.variants)
                            }
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                          <span className="w-8 sm:w-10 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1, item.variants)
                            }
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4">
                          <span className="text-sm sm:text-base font-bold text-orange-500 hidden sm:block">
                            {formatPrice(itemTotal, item.product.currency)}
                          </span>
                          <span className="sm:hidden text-base font-bold text-orange-500">
                            {formatPrice(itemTotal, item.product.currency)}
                          </span>
                          <div className="flex items-center gap-1 sm:gap-2">
                            <button
                              onClick={() => toggleFavorite(item.product.id)}
                              className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                                isFav
                                  ? "text-red-500"
                                  : "text-gray-400 hover:text-red-500"
                              }`}
                            >
                              <Heart
                                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                                  isFav ? "fill-current" : ""
                                }`}
                              />
                            </button>
                            <button
                              onClick={() => removeItem(item.product.id, item.variants)}
                              className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center justify-between mt-4 md:mt-6 bg-white rounded-xl shadow-sm p-3 md:p-4">
              <Link
                href={`/${locale}/`}
                className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                {t("continueShopping")}
              </Link>
              <button
                onClick={() => setShowClearConfirm(true)}
                className="text-red-500 hover:text-red-600 transition-colors text-sm flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                {t("clearCart")}
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 sticky top-20">
              <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4 md:mb-5">
                {t("summary", { count: selectedCount })}
              </h2>

              <div className="mb-4 md:mb-5">
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                  <Tag className="w-4 h-4" />
                  Promo Code
                </label>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl p-3">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600 shrink-0" />
                      <div>
                        <span className="text-sm font-medium text-green-700">
                          {appliedCoupon.code}
                        </span>
                        <p className="text-xs text-green-600">
                          {appliedCoupon.description}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="p-1 text-green-600 hover:text-green-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) =>
                          setPromoCode(e.target.value.toUpperCase())
                        }
                        placeholder="Enter code"
                        className="flex-1 px-3 sm:px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="px-4 sm:px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium text-sm"
                      >
                        Apply
                      </button>
                    </div>
                    {couponMessage && (
                      <p
                        className={`text-xs ${
                          couponMessage.type === "success"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {couponMessage.text}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">Try "SAVE10" for 10% off</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-4 md:mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{t("subtotal")}</span>
                  <span>{formatPrice(subtotal, "USD")}</span>
                </div>

                {selectedCount < items.length && (
                  <div className="flex justify-between text-xs sm:text-sm text-gray-500">
                    <span>
                      ({t("itemsUnselected", { count: items.length - selectedCount })})
                    </span>
                    <span>
                      -{formatPrice(subtotal - selectedSubtotal, "USD")}
                    </span>
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>{t("discount")}</span>
                    <span>-{formatPrice(discount, "USD")}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm text-gray-600">
                  <span>{t("shipping")}</span>
                  <span
                    className={
                      shipping === 0 ? "text-green-600 font-medium" : ""
                    }
                  >
                    {shipping === 0 ? t("freeShipping") : formatPrice(shipping, "USD")}
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between text-base sm:text-lg font-bold">
                  <span>{t("total")}</span>
                  <span className="text-orange-500">
                    {formatPrice(total, "USD")}
                  </span>
                </div>
              </div>

              {shipping > 0 && (
                <div className="bg-orange-50 rounded-xl p-3 sm:p-4 mb-4 md:mb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">
                      {t("addMoreForFree", {
                        amount: (50 - selectedSubtotal).toFixed(2),
                      })}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(
                          (selectedSubtotal / 50) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedCount > 0 ? (
                <Link
                  href={`/${locale}/checkout`}
                  className="block w-full py-3 bg-orange-500 text-white font-semibold text-center rounded-xl hover:bg-orange-600 transition-colors"
                >
                  {t("checkout")} ({selectedCount})
                </Link>
              ) : (
                <button
                  disabled
                  className="block w-full py-3 bg-gray-200 text-gray-500 font-semibold text-center rounded-xl cursor-not-allowed"
                >
                  {t("selectItemsToCheckout")}
                </button>
              )}

              <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 shrink-0" />
                  <span>Secure 256-bit SSL encryption</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0" />
                  <span>Free shipping on orders over $50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-3 sm:p-4 z-30">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500">
              {t("selected", { count: selectedCount })}
            </div>
            <div className="text-lg sm:text-xl font-bold text-orange-500">
              {formatPrice(total, "USD")}
            </div>
          </div>
          {selectedCount > 0 ? (
            <Link
              href={`/${locale}/checkout`}
              className="px-6 sm:px-8 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
            >
              {t("checkout")}
            </Link>
          ) : (
            <button
              disabled
              className="px-6 sm:px-8 py-3 bg-gray-200 text-gray-500 font-semibold rounded-xl cursor-not-allowed"
            >
              {t("checkout")}
            </button>
          )}
        </div>
      </div>

      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowClearConfirm(false)}
          />
          <div className="relative bg-white rounded-2xl p-5 sm:p-6 max-w-sm w-full mx-4 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {t("clearCartConfirm")}
            </h3>
            <p className="text-gray-500 mb-5 text-sm sm:text-base">
              {t("clearCartDesc", { count: items.length })}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                {t("cancel")}
              </button>
              <button
                onClick={() => {
                  clearCart();
                  setShowClearConfirm(false);
                }}
                className="flex-1 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors font-medium"
              >
                {t("clearAll")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
