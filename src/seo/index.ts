import { localizePath, normalizePath } from "../i18n/index.js";

export const SITE_URL = "https://shime.su";

export const LOCALES = ["ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const ROBOTS_NOINDEX = "noindex, follow";

export const SITE_NAMES: Record<Locale, string> = {
  ru: "Илья Мазунин",
  en: "Ilya Mazunin",
};

export const OG_LOCALES: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
};

export type OgType = "website" | "article";

export interface HreflangAlternate {
  hreflang: Locale | "x-default";
  href: string;
}

export interface PageSeo {
  title: string;
  description: string;
  robots: string;
  canonical?: string;
  alternates: HreflangAlternate[];
  type: OgType;
  siteName: string;
  locale: string;
  localeAlternate: string;
  noindex: boolean;
}

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * Normalizes and safely encodes a site path for use in URLs/hrefs.
 * Every path segment is encoded once (spaces -> %20, Cyrillic -> UTF-8
 * escapes); the site root stays "/".
 */
export function encodePath(pathname: string): string {
  const normalized = normalizePath(pathname);
  if (normalized === "/") {
    return "/";
  }
  return normalized
    .split("/")
    .map((segment) => encodeURIComponent(safeDecodeSegment(segment)))
    .join("/");
}

/** Builds an absolute URL on the production site (no trailing slash except root). */
export function absoluteUrl(pathname: string, siteUrl = SITE_URL): string {
  const base = `${siteUrl.replace(/\/+$/, "")}/`;
  return new URL(encodePath(pathname), base).href;
}

/** Absolute canonical URL for a locale-prefixed path. */
export function canonicalUrl(localizedPath: string): string {
  return absoluteUrl(localizedPath);
}

/** Absolute URL for a locale-agnostic route path in the given locale. */
export function localizedAbsoluteUrl(
  routePath: string,
  lang: Locale = "ru"
): string {
  return absoluteUrl(localizePath(routePath, lang));
}

/**
 * Builds the reciprocal hreflang set for the available locale versions of a
 * page. The input maps locales to their locale-prefixed paths, e.g.
 * `{ ru: "/cases/plants-store", en: "/en/cases/plants-store" }`.
 * `x-default` points to the Russian version and is only emitted when it
 * exists.
 */
export function hreflangAlternates(
  paths: Partial<Record<Locale, string>>
): HreflangAlternate[] {
  const alternates: HreflangAlternate[] = [];
  for (const lang of LOCALES) {
    const path = paths[lang];
    if (path) {
      alternates.push({ hreflang: lang, href: canonicalUrl(path) });
    }
  }
  if (paths.ru) {
    alternates.push({ hreflang: "x-default", href: canonicalUrl(paths.ru) });
  }
  return alternates;
}

/**
 * Builds hreflang alternates for a locale-agnostic route path, limited to the
 * locales where the page actually exists.
 */
export function routeAlternates(
  routePath: string,
  langs: readonly Locale[] = LOCALES
): HreflangAlternate[] {
  const paths: Partial<Record<Locale, string>> = {};
  for (const lang of langs) {
    paths[lang] = localizePath(routePath, lang);
  }
  return hreflangAlternates(paths);
}

interface BuildSeoOptions {
  lang: Locale;
  /** Locale-prefixed page path, e.g. "/" or "/en/cases". */
  path: string;
  title: string;
  description?: string;
  type?: OgType;
  alternates?: HreflangAlternate[];
  noindex?: boolean;
}

export function buildSeo({
  lang,
  path,
  title,
  description = "",
  type = "website",
  alternates = [],
  noindex = false,
}: BuildSeoOptions): PageSeo {
  const indexable = !noindex;
  return {
    title,
    description,
    robots: indexable ? ROBOTS_INDEX : ROBOTS_NOINDEX,
    canonical: indexable ? canonicalUrl(path) : undefined,
    alternates: indexable ? alternates : [],
    type,
    siteName: SITE_NAMES[lang] ?? SITE_NAMES.ru,
    locale: OG_LOCALES[lang] ?? OG_LOCALES.ru,
    localeAlternate: lang === "en" ? OG_LOCALES.ru : OG_LOCALES.en,
    noindex: !indexable,
  };
}

interface BuildRouteSeoOptions {
  lang: Locale;
  /** Locale-agnostic route path, e.g. "/", "/cases", "/cases/<slug>". */
  routePath: string;
  title: string;
  description?: string;
  type?: OgType;
  /** Locales that actually have a counterpart for this route. */
  langs?: readonly Locale[];
}

export function buildRouteSeo({
  lang,
  routePath,
  title,
  description = "",
  type = "website",
  langs = LOCALES,
}: BuildRouteSeoOptions): PageSeo {
  const availableLangs = langs.includes(lang) ? langs : [...langs, lang];
  return buildSeo({
    lang,
    path: localizePath(routePath, lang),
    title,
    description,
    type,
    alternates: routeAlternates(routePath, availableLangs),
  });
}

export function buildNoindexSeo({
  lang,
  title,
  description = "",
}: Omit<BuildRouteSeoOptions, "routePath" | "type" | "langs">): PageSeo {
  return buildSeo({
    lang,
    path: localizePath("/", lang),
    title,
    description,
    noindex: true,
  });
}
