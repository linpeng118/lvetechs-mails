"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const languages = [
    { value: "en", label: "English" },
    { value: "zh", label: "中文" },
  ];

  const currentLang = languages.find((l) => l.value === locale) || languages[0];

  const handleChange = (value: string) => {
    const newPathname = pathname.replace(`/${locale}`, `/${value}`);
    router.push(newPathname);
  };

  return (
    <select
      value={currentLang.value}
      onChange={(e) => handleChange(e.target.value)}
      className="w-28 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      {languages.map((lang) => (
        <option key={lang.value} value={lang.value}>
          {lang.label}
        </option>
      ))}
    </select>
  );
}
