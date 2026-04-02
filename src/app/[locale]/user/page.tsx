"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { EcommerceHeader } from "@/components/ecommerce";
import { useEcommerceStore } from "@/lib/ecommerce";
import { formatPrice } from "@/lib/ecommerce";
import { products } from "@/lib/products";
import type { Order, Address } from "@/lib/products";
import {
  User, Package, Heart, MapPin, CreditCard, Settings,
  LogOut, Clock, Check, Truck, X, Plus, Edit2,
  Trash2, Bell, Lock, Star, ChevronDown, ChevronUp,
  Globe,
} from "lucide-react";

type TabType = "overview" | "orders" | "favorites" | "addresses" | "settings";
const ALL_TABS: TabType[] = ["overview", "orders", "favorites", "addresses", "settings"];

const mockOrders: Order[] = [
  {
    id: "order-001", orderNumber: "LV20240315001", status: "delivered" as const,
    items: [{ product: { id: "prod-001", slug: "wireless-bluetooth-earbuds-pro", name: "Wireless Bluetooth Earbuds Pro with Active Noise Cancellation", description: "", price: 79.99, currency: "USD", images: ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200"], category: { id: "1", slug: "electronics", name: "Electronics" }, tags: ["bestseller"], rating: 4.7, reviewCount: 12543, stock: 100, minOrder: 1 }, quantity: 2, variants: { Color: "Matte Black" } }],
    subtotal: 194.97, shipping: 0, tax: 15.6, discount: 10, total: 200.57, currency: "USD",
    shippingAddress: { id: "addr-1", name: "John Doe", phone: "+1 234 567 8900", street: "123 Main Street, Apt 4B", city: "New York", state: "NY", province: "NY", zip: "10001", postalCode: "10001", country: "United States", countryCode: "US", isDefault: true },
    paymentMethod: { id: "card", name: "Credit Card", icon: "💳", enabled: true },
    createdAt: "2024-03-15T10:30:00Z", updatedAt: "2024-03-20T14:00:00Z",
  },
  {
    id: "order-002", orderNumber: "LV20240320002", status: "shipped" as const,
    items: [{ product: { id: "prod-002", slug: "smart-watch-series-5", name: "Smart Watch Series 5 - GPS & Cellular", description: "", price: 299.99, currency: "USD", images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"], category: { id: "1", slug: "electronics", name: "Electronics" }, tags: ["smart"], rating: 4.9, reviewCount: 8721, stock: 50, minOrder: 1 }, quantity: 1, variants: { Color: "Space Gray" } }],
    subtotal: 299.99, shipping: 9.99, tax: 24.0, discount: 0, total: 333.98, currency: "USD",
    shippingAddress: { id: "addr-1", name: "John Doe", phone: "+1 234 567 8900", street: "123 Main Street, Apt 4B", city: "New York", state: "NY", province: "NY", zip: "10001", postalCode: "10001", country: "United States", countryCode: "US", isDefault: true },
    paymentMethod: { id: "paypal", name: "PayPal", icon: "🅿️", enabled: true },
    createdAt: "2024-03-20T15:45:00Z", updatedAt: "2024-03-21T09:00:00Z",
  },
  {
    id: "order-003", orderNumber: "LV20240325003", status: "processing" as const,
    items: [{ product: { id: "prod-004", slug: "minimalist-desk-lamp", name: "Minimalist LED Desk Lamp with Wireless Charging", description: "", price: 59.99, currency: "USD", images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200"], category: { id: "home", slug: "home-garden", name: "Home & Garden" }, tags: ["office"], rating: 4.6, reviewCount: 4521, stock: 30, minOrder: 1 }, quantity: 1, variants: {} }],
    subtotal: 59.99, shipping: 0, tax: 4.8, discount: 5, total: 59.79, currency: "USD",
    shippingAddress: { id: "addr-2", name: "John Doe", phone: "+1 234 567 8900", street: "456 Oak Avenue", city: "Los Angeles", state: "CA", province: "CA", zip: "90001", postalCode: "90001", country: "United States", countryCode: "US", isDefault: false },
    paymentMethod: { id: "apple", name: "Apple Pay", icon: "🍎", enabled: true },
    createdAt: "2024-03-25T08:20:00Z", updatedAt: "2024-03-25T08:20:00Z",
  },
  {
    id: "order-004", orderNumber: "LV20240328004", status: "pending" as const,
    items: [{ product: { id: "prod-008", slug: "skincare-set-vitamin-c", name: "Vitamin C Skincare Set - 5 Products", description: "", price: 69.99, currency: "USD", images: ["https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200"], category: { id: "beauty", slug: "beauty-health", name: "Beauty & Health" }, tags: ["skincare"], rating: 4.6, reviewCount: 5432, stock: 20, minOrder: 1 }, quantity: 1, variants: {} }],
    subtotal: 69.99, shipping: 9.99, tax: 5.6, discount: 0, total: 85.58, currency: "USD",
    shippingAddress: { id: "addr-1", name: "John Doe", phone: "+1 234 567 8900", street: "123 Main Street, Apt 4B", city: "New York", state: "NY", province: "NY", zip: "10001", postalCode: "10001", country: "United States", countryCode: "US", isDefault: true },
    paymentMethod: { id: "card", name: "Credit Card", icon: "💳", enabled: true },
    createdAt: "2024-03-28T11:15:00Z", updatedAt: "2024-03-28T11:15:00Z",
  },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string; icon: React.ReactNode }> = {
  pending: { label: "Pending", color: "text-yellow-700", bgColor: "bg-yellow-50", icon: <Clock className="w-4 h-4" /> },
  processing: { label: "Processing", color: "text-purple-700", bgColor: "bg-purple-50", icon: <Package className="w-4 h-4" /> },
  shipped: { label: "Shipped", color: "text-indigo-700", bgColor: "bg-indigo-50", icon: <Truck className="w-4 h-4" /> },
  delivered: { label: "Delivered", color: "text-green-700", bgColor: "bg-green-50", icon: <Check className="w-4 h-4" /> },
  cancelled: { label: "Cancelled", color: "text-red-700", bgColor: "bg-red-50", icon: <X className="w-4 h-4" /> },
};

function UserAccountContent() {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const activeTab: TabType = ALL_TABS.includes(typeParam as TabType) ? (typeParam as TabType) : "overview";
  const [mobileTabOpen, setMobileTabOpen] = useState(false);
  const { favorites, addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, toggleFavorite } = useEcommerceStore();
  const [profile] = useState({ name: "John Doe", email: "john.doe@example.com", phone: "+1 234 567 8900" });
  const [notifications, setNotifications] = useState({ orderUpdates: true, promotions: true, newsletter: false });
  const [orderFilter, setOrderFilter] = useState<string>("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | undefined>();

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "overview", label: "Overview", icon: <User className="w-5 h-5" /> },
    { id: "orders", label: "My Orders", icon: <Package className="w-5 h-5" />, count: mockOrders.length },
    { id: "favorites", label: "Wishlist", icon: <Heart className="w-5 h-5" />, count: favorites.length },
    { id: "addresses", label: "Addresses", icon: <MapPin className="w-5 h-5" />, count: addresses.length },
    { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ];

  const favoriteProducts = useMemo(() => products.filter((p) => favorites.includes(p.id)), [favorites]);
  const filteredOrders = useMemo(() => orderFilter === "all" ? mockOrders : mockOrders.filter((o) => o.status === orderFilter), [orderFilter]);
  const stats = useMemo(() => ({ totalOrders: mockOrders.length, pendingOrders: mockOrders.filter((o) => ["pending", "paid", "processing"].includes(o.status)).length, wishlistItems: favorites.length }), [favorites.length]);

  return (
    <div className="min-h-screen bg-gray-50">
      <EcommerceHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">{profile.name.charAt(0).toUpperCase()}</div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{profile.name}</p>
                  <p className="text-sm text-gray-500 truncate">{profile.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <Link key={tab.id} href={`/${locale}/user?type=${tab.id}`} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === tab.id ? "bg-orange-50 text-orange-500" : "text-gray-600 hover:bg-gray-50"}`}>
                    {tab.icon}<span className="flex-1 text-left font-medium">{tab.label}</span>
                    {tab.count !== undefined && tab.count > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">{tab.count}</span>}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"><LogOut className="w-5 h-5" /><span className="font-medium">Sign Out</span></button>
              </div>
            </div>
          </aside>
          <main className="flex-1 min-w-0">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-800">Account Overview</h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[{ label: "Total Orders", value: stats.totalOrders, icon: <Package className="w-6 h-6" />, color: "from-orange-400 to-red-500" }, { label: "Pending", value: stats.pendingOrders, icon: <Clock className="w-6 h-6" />, color: "from-yellow-400 to-orange-500" }, { label: "Wishlist", value: stats.wishlistItems, icon: <Heart className="w-6 h-6" />, color: "from-red-400 to-pink-500" }, { label: "Addresses", value: addresses.length, icon: <MapPin className="w-6 h-6" />, color: "from-blue-400 to-indigo-500" }].map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3`}>{stat.icon}</div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
                    <Link href={`/${locale}/user?type=orders`} className="text-sm text-orange-500 hover:text-orange-600 font-medium">View All</Link>
                  </div>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 3).map((order) => {
                      const status = statusConfig[order.status];
                      return (
                        <div key={order.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 hidden md:block"><Image src={order.items[0].product.images[0]} alt="" fill className="object-cover" sizes="48px" /></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">#{order.orderNumber}</p>
                            <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bgColor} ${status.color}`}>{status.icon}{status.label}</span>
                          <span className="font-semibold text-gray-900">{formatPrice(order.total, order.currency)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
            {activeTab === "orders" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-gray-800">My Orders</h1>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {["all", "pending", "processing", "shipped", "delivered", "cancelled"].map((filter) => (
                    <button key={filter} onClick={() => setOrderFilter(filter)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${orderFilter === filter ? "bg-orange-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"}`}>{filter.charAt(0).toUpperCase() + filter.slice(1)}</button>
                  ))}
                </div>
                {filteredOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center"><Package className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-gray-800 mb-2">No orders found</h3><Link href={`/${locale}`} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Start Shopping</Link></div>
                ) : filteredOrders.map((order) => {
                  const status = statusConfig[order.status];
                  const isExpanded = expandedOrder === order.id;
                  return (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                      <div className="p-4 md:p-6 cursor-pointer" onClick={() => setExpandedOrder(isExpanded ? null : order.id)}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden md:block"><Image src={order.items[0].product.images[0]} alt="" fill className="object-cover" sizes="64px" /></div>
                            <div><p className="font-semibold text-gray-800">#{order.orderNumber}</p><p className="text-sm text-gray-500">{order.items.length} item(s) &bull; {new Date(order.createdAt).toLocaleDateString()}</p></div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${status.bgColor} ${status.color}`}>{status.icon}{status.label}</span>
                            <span className="text-xl font-bold text-orange-500">{formatPrice(order.total, order.currency)}</span>
                            {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                          </div>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="px-4 md:px-6 pb-4 md:pb-6 border-t border-gray-100 pt-4 space-y-4">
                          <div className="flex gap-3 overflow-x-auto">
                            {order.items.slice(0, 4).map((item) => (
                              <Link key={item.product.id} href={`/${locale}/product/${item.product.slug}`} className="shrink-0">
                                <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-100 hover:border-orange-300 transition-colors"><Image src={item.product.images[0]} alt="" fill className="object-cover" sizes="64px" /></div>
                              </Link>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {order.status === "delivered" && <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Star className="w-4 h-4 inline mr-1" />Write Review</button>}
                            {(order.status === "shipped" || order.status === "delivered") && <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Truck className="w-4 h-4 inline mr-1" />Track Package</button>}
                            <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-xl hover:bg-orange-50 text-sm font-medium ml-auto">View Details</button>
                            <button className="px-4 py-2 text-gray-500 hover:text-gray-700 text-sm font-medium">Buy Again</button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {activeTab === "favorites" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-gray-800">Wishlist</h1>
                {favoriteProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center"><Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-gray-800 mb-2">Your wishlist is empty</h3><Link href={`/${locale}`} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Browse Products</Link></div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {favoriteProducts.map((product) => (
                      <div key={product.id} className="bg-white rounded-2xl shadow-sm overflow-hidden group">
                        <Link href={`/${locale}/product/${product.slug}`} className="block">
                          <div className="relative h-40 overflow-hidden"><Image src={product.images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 50vw, 25vw" /><button onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }} className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"><Heart className="w-4 h-4 text-red-500 fill-current" /></button></div>
                          <div className="p-3"><p className="text-xs text-gray-500 mb-0.5 truncate">{product.category.name}</p><h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{product.name}</h3><p className="text-base font-bold text-orange-500">{formatPrice(product.price, product.currency)}</p></div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeTab === "addresses" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-gray-800">Addresses</h1><button onClick={() => { setEditingAddress(undefined); setShowAddressModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium text-sm"><Plus className="w-4 h-4" />Add New</button></div>
                {addresses.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center"><MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h3 className="text-lg font-semibold text-gray-800 mb-2">No saved addresses</h3><button onClick={() => { setEditingAddress(undefined); setShowAddressModal(true); }} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Add New Address</button></div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div key={addr.id} className={`bg-white rounded-2xl shadow-sm p-5 relative ${addr.isDefault ? "ring-2 ring-orange-300" : ""}`}>
                        {addr.isDefault && <span className="absolute top-3 right-3 bg-orange-100 text-orange-600 text-xs font-medium px-2 py-1 rounded-full">Default</span>}
                        <div className="flex items-start gap-3 mb-3">
                          <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                          <div><p className="font-semibold text-gray-800">{addr.name}</p><p className="text-sm text-gray-600">{addr.phone}</p><p className="text-sm text-gray-500 mt-1">{addr.street}<br />{addr.city}, {addr.province} {addr.postalCode}<br />{addr.country}</p></div>
                        </div>
                        <div className="flex gap-2">
                          {!addr.isDefault && <button onClick={() => setDefaultAddress(addr.id)} className="text-sm text-gray-500 hover:text-orange-500 font-medium">Set as Default</button>}
                          <button onClick={() => { setEditingAddress(addr); setShowAddressModal(true); }} className="flex items-center gap-1 text-sm text-gray-500 hover:text-orange-500 font-medium ml-auto"><Edit2 className="w-3.5 h-3.5" />Edit</button>
                          <button onClick={() => { if (confirm("Are you sure?")) deleteAddress(addr.id); }} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-medium"><Trash2 className="w-3.5 h-3.5" />Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><User className="w-5 h-5 text-orange-500" />Profile Information</h2>
                  <div className="flex items-center gap-4 mb-6"><div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">{profile.name.charAt(0).toUpperCase()}</div><div><p className="font-semibold text-gray-800">{profile.name}</p><p className="text-sm text-gray-500">{profile.email}</p></div></div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[{ label: "Full Name", value: profile.name }, { label: "Email", value: profile.email }, { label: "Phone", value: profile.phone }].map((f) => (
                      <div key={f.label}><label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label><input type="text" value={f.value} readOnly className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-500" /></div>
                    ))}
                    <div className="flex items-end"><button className="px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Save Changes</button></div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Globe className="w-5 h-5 text-orange-500" />Language</h2>
                  <p className="text-sm text-gray-500">Changing the language will redirect you to the equivalent page.</p>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Lock className="w-5 h-5 text-orange-500" />Password</h2>
                  <button className="px-5 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-700">Change Password</button>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Bell className="w-5 h-5 text-orange-500" />Notifications</h2>
                  <div className="space-y-4">
                    {[{ key: "orderUpdates", label: "Order updates and shipping notifications" }, { key: "promotions", label: "Promotions and special offers" }, { key: "newsletter", label: "Newsletter" }].map((item) => (
                      <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                        <div className="relative mt-0.5"><input type="checkbox" checked={notifications[item.key as keyof typeof notifications]} onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })} className="sr-only peer" /><div className="w-10 h-6 bg-gray-200 peer-checked:bg-orange-500 rounded-full transition-colors" /><div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform" /></div>
                        <div><p className="font-medium text-gray-800">{item.label}</p></div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function UserAccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-500">Loading...</div></div>}>
      <UserAccountContent />
    </Suspense>
  );
}
