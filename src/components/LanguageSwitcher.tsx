"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/localePath";

const languageNames: Record<Locale, string> = {
  cs: "Čeština",
  en: "English",
  de: "Deutsch",
  uk: "Українська",
};

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocalePath(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={`px-2 py-1 text-xs uppercase tracking-wider rounded transition-colors ${
            locale === current
              ? "bg-vermillion text-washi font-bold"
              : "text-tatami/60 hover:text-vermillion"
          }`}
        >
          <span aria-hidden="true">{locale}</span>
          <span className="sr-only">{languageNames[locale]}</span>
        </Link>
      ))}
    </div>
  );
}
