import { defaultLocale, locales, type Locale } from "@/i18n/config";

/** Tatáž adresa v jiném jazyce: vymění (nebo doplní) jazykový prefix cesty. */
export function switchLocalePath(pathname: string, newLocale: Locale) {
  const segments = pathname.split("/");
  // segments[0] is "", segments[1] is the locale
  if (locales.includes(segments[1] as Locale)) {
    segments[1] = newLocale;
  } else {
    segments.splice(1, 0, newLocale);
  }
  return segments.join("/");
}

/** Jazyk podle prefixu adresy (/en/…, /de/…, /uk/…); cokoli jiného je čeština. */
export function localeFromPath(pathname: string, basePath = ""): Locale {
  const first = pathname.slice(basePath.length).split("/")[1];
  return locales.find((l) => l === first) ?? defaultLocale;
}
