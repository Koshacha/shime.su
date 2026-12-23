import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { slugify } from "../shared/utils";
import {
  localizedAbsoluteUrl,
  routeAlternates,
  type HreflangAlternate,
  type Locale,
} from "../seo/index";

const STATIC_ROUTES = ["/", "/cases", "/experience"] as const;
const CASE_COLLECTIONS = { ru: "casesRu", en: "casesEn" } as const;

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  alternates: HreflangAlternate[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatLastmod(value: unknown): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString().slice(0, 10);
}

function renderUrl(entry: SitemapEntry): string {
  const lines = ["  <url>", `    <loc>${escapeXml(entry.loc)}</loc>`];
  if (entry.lastmod) {
    lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
  }
  for (const alternate of entry.alternates) {
    lines.push(
      `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeXml(alternate.href)}"/>`
    );
  }
  lines.push("  </url>");
  return lines.join("\n");
}

export const GET: APIRoute = async () => {
  const entriesByLocale = {
    ru: await getCollection(CASE_COLLECTIONS.ru),
    en: await getCollection(CASE_COLLECTIONS.en),
  } satisfies Record<Locale, Awaited<ReturnType<typeof getCollection>>>;

  const publishedByLocale = {
    ru: entriesByLocale.ru.filter((entry) => entry.data.published !== false),
    en: entriesByLocale.en.filter((entry) => entry.data.published !== false),
  };

  const casesBySlug = {
    ru: new Map(
      publishedByLocale.ru.map((entry) => [slugify(entry.id), entry])
    ),
    en: new Map(
      publishedByLocale.en.map((entry) => [slugify(entry.id), entry])
    ),
  };

  const urls: SitemapEntry[] = [];

  for (const routePath of STATIC_ROUTES) {
    const alternates = routeAlternates(routePath);
    for (const lang of ["ru", "en"] as const) {
      urls.push({
        loc: localizedAbsoluteUrl(routePath, lang),
        alternates,
      });
    }
  }

  const caseSlugs = [
    ...new Set([...casesBySlug.ru.keys(), ...casesBySlug.en.keys()]),
  ].sort();

  for (const slug of caseSlugs) {
    const availableLocales: Locale[] = [];
    if (casesBySlug.ru.has(slug)) availableLocales.push("ru");
    if (casesBySlug.en.has(slug)) availableLocales.push("en");

    const routePath = `/cases/${slug}`;
    const alternates = routeAlternates(routePath, availableLocales);

    for (const lang of availableLocales) {
      const entry = casesBySlug[lang].get(slug)!;
      urls.push({
        loc: localizedAbsoluteUrl(routePath, lang),
        lastmod: formatLastmod(
          entry.data.dateModified ?? entry.data.datePublished
        ),
        alternates,
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(renderUrl).join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
