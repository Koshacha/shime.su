import en from "./en.js";
import ru from "./ru.js";

// Locale configuration mirrors the source Nuxt project:
// two languages, Russian is the unprefixed default.
export const defaultLocale = "ru";
export const locales = ["ru", "en"];
export const localeNames = {
  ru: "Русский",
  en: "English",
};

const dictionaries = { ru, en };

function lookup(dictionary, key) {
  return key.split(".").reduce((value, part) => {
    if (value && typeof value === "object" && part in value) {
      return value[part];
    }
    return undefined;
  }, dictionary);
}

/**
 * Returns a `t()` helper bound to a language.
 * Keys use the same dot notation as the source i18n dictionaries,
 * e.g. t("nav.cases"), t("footer.back-to-top").
 */
export function useTranslations(lang = defaultLocale) {
  const dictionary = dictionaries[lang] ?? dictionaries[defaultLocale];

  const t = (key) => {
    const value = lookup(dictionary, key);
    return typeof value === "string" ? value : key;
  };

  return { t, lang, dictionary };
}

/**
 * Decodes a URL pathname. Prerendered dynamic routes expose
 * `Astro.url.pathname` percent-encoded ("/cases/Plants%20Store"), while links
 * are encoded once in `href()`; decoding keeps it from being encoded twice.
 * `decodeURI` leaves reserved escapes (%2F, %3F, ...) untouched, and paths
 * containing a literal "%" are returned unchanged instead of throwing.
 */
export function decodePath(pathname = "/") {
  try {
    return decodeURI(pathname);
  } catch {
    return pathname;
  }
}

/**
 * Normalizes a URL pathname: guarantees a leading slash and removes the
 * trailing one (except for the site root). Prerendered pages expose
 * `Astro.url.pathname` with a trailing slash ("/en/cases/"), so normalizing
 * keeps every generated link identical to the source URLs.
 */
export function normalizePath(pathname = "/") {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
}

/**
 * Returns the route parameter value of a locale for the optional
 * `[...lang]` segment: the default locale is unprefixed, so it maps to
 * `undefined`, which is what `getStaticPaths()` accepts for a rest parameter.
 *   localeParam("ru") -> undefined
 *   localeParam("en") -> "en"
 */
export function localeParam(lang = defaultLocale) {
  return lang === defaultLocale ? undefined : lang;
}

/**
 * `getStaticPaths()` params for a route that uses the optional `[...lang]`
 * segment, so a single page file serves both locales:
 *   /posts (ru) and /en/posts (en).
 */
export function localeStaticPaths() {
  return locales.map((lang) => ({ params: { lang: localeParam(lang) } }));
}

/**
 * Detects the language from a URL pathname.
 *   getLocaleFromPath("/en/cases") -> "en"
 *   getLocaleFromPath("/cases") -> "ru"
 */
export function getLocaleFromPath(pathname = "/") {
  const [, first] = normalizePath(pathname).split("/");
  return locales.includes(first) ? first : defaultLocale;
}

/**
 * Resolves the language of the current route: the `[...lang]` route parameter
 * when the page has one, otherwise the locale prefix of the requested URL.
 * Used by pages and by `BaseLayout`, so both always agree.
 */
export function getLocale(astro) {
  const param = astro.params?.lang;
  if (locales.includes(param)) {
    return param;
  }
  return getLocaleFromPath(astro.url?.pathname);
}

/**
 * Adds the locale prefix to a locale-agnostic site path.
 *   localizePath("/cases", "ru") -> "/cases"
 *   localizePath("/cases", "en") -> "/en/cases"
 */
export function localizePath(path, lang = defaultLocale) {
  const clean = normalizePath(path);
  if (lang === defaultLocale) {
    return clean;
  }
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Removes a locale prefix from a URL pathname. */
export function stripLocale(pathname) {
  const clean = normalizePath(pathname);
  for (const locale of locales) {
    if (locale === defaultLocale) {
      continue;
    }
    if (clean === `/${locale}`) {
      return "/";
    }
    if (clean.startsWith(`/${locale}/`)) {
      return clean.slice(locale.length + 1);
    }
  }
  return clean;
}

/**
 * Builds the URL of the same page in another language,
 * so the language switcher never points to a missing route.
 *   switchLocalePath("/en/cases/Plants Store", "ru") -> "/cases/Plants Store"
 */
export function switchLocalePath(pathname, targetLang) {
  return localizePath(stripLocale(pathname), targetLang);
}

/** Path of a case page inside a language. */
export function casePath(id, lang = defaultLocale) {
  return localizePath(`/cases/${id}`, lang);
}

/** Encodes a path for use in an href (case file names contain spaces). */
export function href(path) {
  return encodeURI(path);
}
