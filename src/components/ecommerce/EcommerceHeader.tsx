'use client';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { useEcommerceStore } from '@/lib/ecommerce';
import { Search, ShoppingCart, Heart, User, Menu, X, Home } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CartDrawer } from './CartDrawer';

export function EcommerceHeader() {
  const locale = useLocale();
  const cartCount = useEcommerceStore(state => state.getCartItemCount());
  const favorites = useEcommerceStore(state => state.favorites);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/${locale}/product?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setIsMobileMenuOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="bg-gray-900 text-white text-xs py-2 hidden md:block">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <span>Free Shipping on Orders Over $50</span>
            <div className="flex gap-4">
              <Link href={`/${locale}/user?type=orders`} className="hover:text-gray-300">Track Order</Link>
              <Link href={`/${locale}/user`} className="hover:text-gray-300">My Account</Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center gap-2 md:gap-8">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Open menu">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <Link href={`/${locale}`} className="flex items-center gap-1 md:gap-2">
              <span className="text-xl md:text-2xl font-bold text-orange-500">LveTech</span>
              <span className="text-xs md:text-sm text-gray-500 hidden sm:inline">Mall</span>
            </Link>
            <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-2xl">
              <div className="flex w-full">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for products, brands..." className="flex-1 px-4 py-2 border-2 border-orange-500 rounded-l-lg focus:outline-none" />
                <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"><Search className="w-5 h-5" /></button>
              </div>
            </form>
            <div className="flex-1 lg:hidden" />
            <div className="hidden lg:flex items-center gap-6">
              <button onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center hover:text-orange-500 cursor-pointer">
                <ShoppingCart className="w-6 h-6" /><span className="text-xs mt-1">Cart</span>
                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount > 99 ? '99+' : cartCount}</span>}
              </button>
              <Link href={`/${locale}/user?type=favorites`} className="relative flex flex-col items-center hover:text-orange-500">
                <Heart className="w-6 h-6" /><span className="text-xs mt-1">Wishlist</span>
                {favorites.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{favorites.length}</span>}
              </Link>
              <Link href={`/${locale}/user`} className="flex flex-col items-center hover:text-orange-500">
                <User className="w-6 h-6" /><span className="text-xs mt-1">Account</span>
              </Link>
            </div>
            <button onClick={() => setIsMobileSearchOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Search"><Search className="w-6 h-6 text-gray-700" /></button>
            <button onClick={() => setIsCartOpen(true)} className="lg:hidden relative p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Cart">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount > 99 ? '99+' : cartCount}</span>}
            </button>
          </div>
          {isMobileSearchOpen && (
            <div className="lg:hidden mt-3 pb-2">
              <form onSubmit={handleSearch} className="flex">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." className="flex-1 px-4 py-2.5 border-2 border-orange-500 rounded-l-lg focus:outline-none text-sm" autoFocus />
                <button type="submit" className="px-5 py-2.5 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"><Search className="w-5 h-5" /></button>
              </form>
            </div>
          )}
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2"><span className="text-2xl font-bold text-orange-500">LveTech</span><span className="text-sm text-gray-500">Mall</span></div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-6 h-6 text-gray-500" /></button>
            </div>
            <nav className="p-4">
              <ul className="space-y-1">
                {[{ href: `/${locale}`, icon: <Home className="w-5 h-5 text-gray-500" />, label: 'Home' }, { href: `/${locale}/user`, icon: <User className="w-5 h-5 text-gray-500" />, label: 'Account' }, { href: `/${locale}/user?type=orders`, icon: <ShoppingCart className="w-5 h-5 text-gray-500" />, label: 'Cart' }, { href: `/${locale}/user?type=favorites`, icon: <Heart className="w-5 h-5 text-gray-500" />, label: 'Wishlist' }].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                      {item.icon}<span className="font-medium text-gray-700">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="flex items-center justify-around py-2">
          {[{ href: `/${locale}`, icon: <Home className="w-5 h-5" />, label: 'Home' }, { href: `/${locale}/user?type=favorites`, icon: <Heart className="w-5 h-5" />, label: 'Wishlist' }, { action: () => setIsCartOpen(true), icon: <ShoppingCart className="w-5 h-5" />, label: 'Cart' }, { href: `/${locale}/user`, icon: <User className="w-5 h-5" />, label: 'Account' }].map((item, i) => (
            item.action ? (
              <button key={i} onClick={item.action} className="relative flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors">
                {item.icon}<span className="text-xs">{item.label}</span>
                {cartCount > 0 && <span className="absolute top-1 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cartCount > 99 ? '99+' : cartCount}</span>}
              </button>
            ) : (
              <Link key={i} href={item.href!} className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors">
                {item.icon}<span className="text-xs">{item.label}</span>
              </Link>
            )
          ))}
        </div>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
