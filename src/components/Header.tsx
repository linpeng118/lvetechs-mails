"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const tNav = useTranslations("Navigation");
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  const navItems = [
    { href: `/${locale}`, label: tNav("home") },
    { href: `/${locale}/product`, label: tNav("product") },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="w-full">
        <div className="w-full flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-10">
            <Link href={`/${locale}`} className="flex items-center gap-3 text-xl font-bold text-zinc-900">
              <span className="bg-gradient-to-r from-zinc-900 to-zinc-700 bg-clip-text text-transparent">
                Next.js Template
              </span>
            </Link>

            <nav className="flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    isActive(item.href)
                      ? "text-blue-600"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {isActive(item.href) && (
                    <span className="absolute inset-0 rounded-lg bg-blue-50" />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
