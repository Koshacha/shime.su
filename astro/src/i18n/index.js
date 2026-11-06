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
 * Adds the locale prefix to a locale-agnostic site path.
 *   localizePath("/cases", "ru") -> "/cases"
 *   localizePath("/cases", "en") -> "/en/cases"
 */
export function localizePath(path, lang = defaultLocale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLocale) {
    return clean;
  }
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Removes a locale prefix from a URL pathname. */
export function stripLocale(pathname) {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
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
