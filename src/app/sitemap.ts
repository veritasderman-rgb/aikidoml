import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { aikidoCupEndsAt, isUpcoming, seminarEndsAt } from "@/config/campaign";
import { SITE_URL, languageAlternates, localizedPath } from "@/lib/seo";

// Statický export – sitemap se vygeneruje jednou při sestavení do out/sitemap.xml.
export const dynamic = "force-static";

/**
 * Cesty všech stránek (bez jazyka) podle složek v `app/[locale]`. Čte se to
 * z disku, aby nová stránka byla v sitemapě sama a žádná adresa se nemusela
 * opisovat ručně – v ruční sitemapě chyběl jazyk a byl v ní překlep.
 */
function pagePaths(dir: string, prefix = ""): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return pagePaths(path.join(dir, entry.name), `${prefix}/${entry.name}`);
    return entry.name === "page.tsx" ? [prefix] : [];
  });
}

/**
 * Stránky jednorázových akcí a konec jejich termínu z `config/campaign.ts`.
 * Po termínu (k okamžiku sestavení) se stránka ze sitemapy vyřadí; samotná
 * stránka zůstává dostupná. Kampaň „Září – měsíc náborů“ tu schválně není,
 * její odkaz vede na trvalou stránku.
 */
const eventPages: Record<string, string> = {
  "/seminar-wasserbauer": seminarEndsAt,
  "/aikido-cup-open": aikidoCupEndsAt,
};

function expiredEventPaths(): Set<string> {
  return new Set(Object.entries(eventPages).filter(([, endsAt]) => !isUpcoming(endsAt)).map(([p]) => p));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const expired = expiredEventPaths();
  const paths = pagePaths(path.join(process.cwd(), "src/app/[locale]"))
    .filter((p) => !expired.has(p))
    .sort();
  return paths.flatMap((p) =>
    locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, p)}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(p)).map(([lang, href]) => [lang, `${SITE_URL}${href}`]),
        ),
      },
    })),
  );
}
