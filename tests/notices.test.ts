import { afterEach, describe, expect, it, vi } from "vitest";
import { isNoticeActive, notices, pendingNotices } from "@/config/notices";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

const at = (iso: string) => new Date(iso).getTime();
const notice = { id: "x", startsAt: "2027-01-05T00:00:00+01:00", endsAt: "2027-01-05T19:00:00+01:00" };

afterEach(() => vi.useRealTimers());

describe("isNoticeActive", () => {
  it("platí od startsAt do endsAt včetně", () => {
    expect(isNoticeActive(notice, at(notice.startsAt) - 1)).toBe(false);
    expect(isNoticeActive(notice, at(notice.startsAt))).toBe(true);
    expect(isNoticeActive(notice, at(notice.endsAt))).toBe(true);
    expect(isNoticeActive(notice, at(notice.endsAt) + 1)).toBe(false);
  });
});

describe("pendingNotices", () => {
  it("vrací i budoucí oznámení, skončená vynechá", () => {
    const [first] = notices;
    vi.useFakeTimers({ now: at(first.startsAt) - 86_400_000 });
    expect(pendingNotices()).toContain(first);
    vi.setSystemTime(at(first.endsAt) + 1);
    expect(pendingNotices()).not.toContain(first);
  });
});

describe("texty oznámení", () => {
  it.each(locales)("každé oznámení má text v jazyce %s", async (locale) => {
    const { common } = await getDictionary(locale);
    for (const n of notices) expect(common.notices).toHaveProperty([n.id]);
  });
});
