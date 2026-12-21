import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** Modul si drží stav, proto se pro každý test načítá znovu s čerstvým `window`. */
let consent: typeof import("@/lib/consent");
let store: Map<string, string>;
let full: boolean;
let onStorage: ((e: { key: string | null }) => void) | undefined;
const gtag = vi.fn();

beforeEach(async () => {
  store = new Map();
  full = false;
  onStorage = undefined;
  gtag.mockClear();
  vi.stubGlobal("window", {
    gtag,
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        if (full) throw new Error("QuotaExceededError");
        store.set(k, v);
      },
    },
    addEventListener: (_: string, l: typeof onStorage) => (onStorage = l),
    removeEventListener: () => (onStorage = undefined),
  });
  vi.resetModules();
  consent = await import("@/lib/consent");
});

afterEach(() => vi.unstubAllGlobals());

describe("souhlas s cookies", () => {
  it("lišta je otevřená, dokud nepadne volba", () => {
    expect(consent.isConsentOpen()).toBe(true);
    consent.writeConsent("denied");
    expect(consent.isConsentOpen()).toBe(false);
    expect(store.get(consent.CONSENT_KEY)).toBe("denied");
  });

  it("do gtag posílá jen analytics_storage", () => {
    consent.writeConsent("granted");
    expect(gtag).toHaveBeenCalledWith("consent", "update", { analytics_storage: "granted" });
  });

  it("volbu si pamatuje, i když ji úložiště odmítne", () => {
    full = true;
    consent.writeConsent("granted");
    expect(consent.isConsentOpen()).toBe(false);
  });

  it("z patičky jde znovu otevřít a nová volba ho zavře", () => {
    consent.writeConsent("granted");
    consent.reopenConsent();
    expect(consent.isConsentOpen()).toBe(true);
    consent.writeConsent("denied");
    expect(consent.isConsentOpen()).toBe(false);
  });

  it("převezme volbu z jiné záložky, cizí klíče ignoruje", () => {
    const listener = vi.fn();
    const unsubscribe = consent.subscribeConsent(listener);
    store.set(consent.CONSENT_KEY, "denied");
    onStorage!({ key: "neco-jineho" });
    expect(listener).not.toHaveBeenCalled();
    onStorage!({ key: consent.CONSENT_KEY });
    expect(listener).toHaveBeenCalledOnce();
    expect(gtag).toHaveBeenCalledWith("consent", "update", { analytics_storage: "denied" });
    unsubscribe();
    expect(onStorage).toBeUndefined();
  });
});
