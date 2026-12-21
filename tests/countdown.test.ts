import { afterEach, describe, expect, it, vi } from "vitest";
import { daysLeft, pluralIndex } from "@/lib/countdown";

afterEach(() => vi.useRealTimers());

describe("pluralIndex", () => {
  // 0 = 5+ („dnů“), 1 = jeden („den“), 2 = 2–4 („dny“)
  it.each(["cs", "en", "de"] as const)("%s: 1 / 2–4 / 5+", (locale) => {
    expect([1, 2, 4, 5, 11, 21, 22].map((n) => pluralIndex(locale, n))).toEqual([1, 2, 2, 0, 0, 0, 0]);
  });

  it("uk se řídí poslední číslicí, 11–14 jsou výjimka", () => {
    expect([1, 2, 4, 5, 11, 12, 14, 21, 22, 25, 101, 111].map((n) => pluralIndex("uk", n))).toEqual([
      1, 2, 2, 0, 0, 0, 0, 1, 2, 0, 1, 0,
    ]);
  });
});

describe("daysLeft", () => {
  const now = (iso: string) => vi.useFakeTimers({ now: new Date(iso) });

  it("počítá kalendářní dny, ne celých 24 hodin", () => {
    now("2026-11-05T23:59:00+01:00");
    expect(daysLeft("2026-11-06T00:01:00+01:00")).toBe(1);
  });

  it("v den akce a po ní je 0", () => {
    now("2026-11-06T08:00:00+01:00");
    expect(daysLeft("2026-11-06T18:00:00+01:00")).toBe(0);
    expect(daysLeft("2026-11-01T18:00:00+01:00")).toBe(0);
  });

  it("přechod na zimní čas počet dnů nerozhodí", () => {
    now("2026-10-24T12:00:00+02:00");
    expect(daysLeft("2026-10-26T12:00:00+01:00")).toBe(2);
  });
});
