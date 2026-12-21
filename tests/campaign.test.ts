import { readFileSync, existsSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  aikidoCupCalendar,
  aikidoCupEndsAt,
  aikidoCupPoster,
  campaigns,
  isUpcoming,
  pickCampaign,
  popupStorageKey,
  seminarCalendar,
  seminarEndsAt,
  seminarPoster,
} from "@/config/campaign";
import popupCs from "@/i18n/dictionaries/cs/popup.json";

const at = (iso: string) => new Date(iso).getTime();

afterEach(() => vi.useRealTimers());

describe("pickCampaign", () => {
  it.each([
    ["2026-08-31T23:59:59+02:00", undefined],
    ["2026-09-01T00:00:00+02:00", "zari-mesic-naboru-2026"],
    ["2026-10-10T12:00:00+02:00", "aikido-cup-open-2026"],
    // Seminář má po dobu svého běhu přednost před turnajem.
    ["2026-10-19T00:00:00+02:00", "seminar-wasserbauer-2026"],
    ["2026-11-06T18:00:00+01:00", "seminar-wasserbauer-2026"],
    ["2026-11-06T18:00:01+01:00", "aikido-cup-open-2026"],
    ["2026-11-22T12:00:00+01:00", "aikido-cup-open-2026"],
    ["2026-11-22T12:00:01+01:00", undefined],
  ])("v čase %s vybere %s", (time, id) => {
    expect(pickCampaign(at(time), null)?.id).toBe(id);
  });

  it("?popup=<id> vynutí kampaň i mimo termín, neznámé id nic neukáže", () => {
    const later = at("2027-03-01T00:00:00+01:00");
    expect(pickCampaign(later, "zari-mesic-naboru-2026")?.id).toBe("zari-mesic-naboru-2026");
    expect(pickCampaign(at("2026-09-15T00:00:00+02:00"), "neexistuje")).toBeUndefined();
  });
});

describe("konfigurace kampaní", () => {
  it("má jedinečná id, platné termíny a texty v popup.json", () => {
    expect(new Set(campaigns.map((c) => c.id)).size).toBe(campaigns.length);
    for (const c of campaigns) {
      expect(at(c.startsAt), c.id).toBeLessThan(at(c.endsAt));
      expect(popupCs.campaigns, c.id).toHaveProperty([c.id]);
    }
  });

  it("odkazuje jen na soubory, které v public/ existují", () => {
    const files = [aikidoCupPoster, seminarPoster, aikidoCupCalendar.ics, seminarCalendar.ics];
    for (const file of files) expect(existsSync(`public${file}`), file).toBe(true);
  });

  it("klíč v localStorage je pro každou kampaň jiný", () => {
    expect(popupStorageKey("x-2027")).toBe("aikido-popup-x-2027");
  });
});

describe("isUpcoming", () => {
  it("platí do okamžiku konce včetně", () => {
    vi.useFakeTimers({ now: at(seminarEndsAt) });
    expect(isUpcoming(seminarEndsAt)).toBe(true);
    vi.setSystemTime(at(seminarEndsAt) + 1);
    expect(isUpcoming(seminarEndsAt)).toBe(false);
  });
});

/** Časy událostí ze souboru .ics jako milisekundy. */
function icsTimes(file: string, key: "DTSTART" | "DTEND") {
  const text = readFileSync(`public${file}`, "utf8");
  return [...text.matchAll(new RegExp(`^${key}:(\\d{4})(\\d\\d)(\\d\\d)T(\\d\\d)(\\d\\d)(\\d\\d)Z`, "gm"))].map(
    ([, y, mo, d, h, mi, s]) => Date.UTC(+y, +mo - 1, +d, +h, +mi, +s),
  );
}

describe.each([
  ["turnaj", aikidoCupCalendar, aikidoCupEndsAt],
  ["seminář", seminarCalendar, seminarEndsAt],
])("kalendář – %s", (_name, calendar, endsAt) => {
  const url = new URL(calendar.google);

  it("Google odkaz má událost, místo a pražské časové pásmo", () => {
    expect(url.origin + url.pathname).toBe("https://calendar.google.com/calendar/render");
    expect(url.searchParams.get("action")).toBe("TEMPLATE");
    expect(url.searchParams.get("ctz")).toBe("Europe/Prague");
    expect(url.searchParams.get("text")).toBeTruthy();
    expect(url.searchParams.get("location")).toBeTruthy();
  });

  it("Google odkaz, .ics i konec akce na webu se shodují", () => {
    // Časy v odkazu jsou místní (Europe/Prague), TZ testů je stejná.
    const [from, to] = url.searchParams
      .get("dates")!
      .split("/")
      .map((v) => at(v.replace(/(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)/, "$1-$2-$3T$4:$5:$6")));
    expect(Math.min(...icsTimes(calendar.ics, "DTSTART"))).toBe(from);
    expect(Math.max(...icsTimes(calendar.ics, "DTEND"))).toBe(to);
    expect(at(endsAt)).toBe(to);
  });
});
