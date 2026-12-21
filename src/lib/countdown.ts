import type { Locale } from "@/i18n/config";

/** Index do countdownDays: 0 = many (5+), 1 = one, 2 = few (2–4). */
export function pluralIndex(locale: Locale, n: number) {
  if (locale === "uk") {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 1;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 2;
    return 0;
  }
  if (n === 1) return 1;
  if (n >= 2 && n <= 4) return 2;
  return 0;
}

/** Kolik kalendářních dnů zbývá do `endsAt` – porovnáváme dny, ne hodiny, ať odpočet sedí na to, co lidem říká kalendář. */
export function daysLeft(endsAt: string) {
  const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = midnight(new Date(endsAt)) - midnight(new Date());
  return Math.max(0, Math.round(diff / 86_400_000));
}
