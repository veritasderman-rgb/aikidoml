import { existsSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { aikidoCupEndsAt, seminarEndsAt } from "@/config/campaign";
import { locales } from "@/i18n/config";
import { SITE_URL, languageAlternates, localizedPath, pageMetadata } from "@/lib/seo";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("seo", () => {
  it("localizedPath a hreflang", () => {
    expect(localizedPath("de", "")).toBe("/de");
    expect(languageAlternates("/o-nas")).toEqual({
      cs: "/cs/o-nas",
      en: "/en/o-nas",
      de: "/de/o-nas",
      uk: "/uk/o-nas",
      "x-default": "/cs/o-nas",
    });
  });

  it("pageMetadata dává každé stránce vlastní kanonickou adresu", () => {
    const meta = pageMetadata("en", "/galerie", "Web", { title: "T", description: "D" });
    expect(meta.alternates?.canonical).toBe("/en/galerie");
    expect(meta.openGraph).toMatchObject({ url: "/en/galerie", locale: "en_GB", siteName: "Web" });
    expect(meta.openGraph).not.toHaveProperty("images");

    const image = { url: "/a.jpg", width: 1, height: 1, alt: "a" };
    expect(pageMetadata("cs", "", "Web", meta as never, image).openGraph).toMatchObject({ images: [image] });
  });
});

describe("asset", () => {
  it.each([
    ["", "/photos/a.jpg"],
    ["/aikidoml", "/aikidoml/photos/a.jpg"],
  ])("s basePath „%s“", async (basePath, expected) => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", basePath);
    vi.resetModules();
    const { asset } = await import("@/lib/assets");
    expect(asset("/photos/a.jpg")).toBe(expected);
  });
});

describe("sitemap", () => {
  const urlsAt = (time: number) => {
    vi.useFakeTimers({ now: time });
    return sitemap().map((e) => e.url);
  };
  const eventUrls = (page: string) => locales.map((l) => `${SITE_URL}/${l}${page}`);
  const before = new Date("2026-10-01T00:00:00+02:00").getTime();

  it("před akcemi obsahuje jejich stránky ve všech jazycích", () => {
    const urls = urlsAt(before);
    expect(urls).toEqual(expect.arrayContaining([...eventUrls("/seminar-wasserbauer"), ...eventUrls("/aikido-cup-open")]));
  });

  it("po termínu akce vyřadí právě její stránku", () => {
    const all = urlsAt(before);
    const betweenEvents = urlsAt(new Date(seminarEndsAt).getTime() + 1);
    expect(all.filter((u) => !betweenEvents.includes(u))).toEqual(eventUrls("/seminar-wasserbauer"));

    const afterBoth = urlsAt(new Date(aikidoCupEndsAt).getTime() + 1);
    expect(betweenEvents.filter((u) => !afterBoth.includes(u))).toEqual(eventUrls("/aikido-cup-open"));
  });

  it("každá adresa je jedinečná, má jazyk, skutečnou stránku a hreflang", () => {
    const entries = (vi.useFakeTimers({ now: before }), sitemap());
    expect(new Set(entries.map((e) => e.url)).size).toBe(entries.length);
    for (const { url, alternates } of entries) {
      const [, locale, ...rest] = new URL(url).pathname.split("/");
      expect(locales).toContain(locale);
      expect(existsSync(["src/app/[locale]", ...rest, "page.tsx"].join("/")), url).toBe(true);
      expect(Object.values(alternates!.languages!)).toContain(url);
    }
  });

  it("priorita: úvod 1, první úroveň 0.8, hlubší 0.6", () => {
    vi.useFakeTimers({ now: before });
    const priority = Object.fromEntries(sitemap().map((e) => [e.url, e.priority]));
    expect(priority[`${SITE_URL}/cs`]).toBe(1);
    expect(priority[`${SITE_URL}/cs/o-nas`]).toBe(0.8);
    expect(priority[`${SITE_URL}/cs/detaily-treninku/kde`]).toBe(0.6);
  });
});
