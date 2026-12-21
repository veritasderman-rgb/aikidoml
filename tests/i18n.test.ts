import { describe, expect, it } from "vitest";
import { defaultLocale, localeFlags, localeNames, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { localeFromPath, switchLocalePath } from "@/lib/localePath";

describe("switchLocalePath", () => {
  it.each([
    ["/cs", "en", "/en"],
    ["/cs/o-nas", "de", "/de/o-nas"],
    ["/en/co-je-to-aikido/etiketa", "uk", "/uk/co-je-to-aikido/etiketa"],
    ["/o-nas", "en", "/en/o-nas"],
    ["/", "en", "/en/"],
  ] as const)("%s → %s = %s", (from, locale, to) => {
    expect(switchLocalePath(from, locale)).toBe(to);
  });
});

describe("localeFromPath", () => {
  it("čte jazyk z prefixu, neznámý je čeština", () => {
    expect(localeFromPath("/uk/galerie")).toBe("uk");
    expect(localeFromPath("/de")).toBe("de");
    expect(localeFromPath("/")).toBe(defaultLocale);
    expect(localeFromPath("/english/x")).toBe(defaultLocale);
  });

  it("přeskočí basePath GitHub Pages", () => {
    expect(localeFromPath("/aikidoml/en/nic", "/aikidoml")).toBe("en");
  });
});

/** Cesty všech hodnot ve slovníku, např. "home.tournament.bring.0". */
function keys(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("slovníky", () => {
  it("každý jazyk má název a vlajku", () => {
    for (const l of locales) {
      expect(localeNames[l]).toBeTruthy();
      expect(localeFlags[l]).toBeTruthy();
    }
  });

  it.each(locales.filter((l) => l !== defaultLocale))("%s má stejné klíče jako čeština", async (locale) => {
    const [expected, actual] = await Promise.all([getDictionary(defaultLocale), getDictionary(locale)]);
    expect(keys(actual).sort()).toEqual(keys(expected).sort());
  });
});
