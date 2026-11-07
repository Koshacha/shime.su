import { stripLocale } from "../i18n/index.js";

// Navigation entries mirror the source `navigation: true` content pages.
export const navigationItems = [
  { key: "home", path: "/" },
  { key: "cases", path: "/cases" },
  { key: "experience", path: "/experience" },
];

/**
 * Resolves the active navigation entry for a page path:
 * `/cases/<slug>` (and its locale prefix) highlights "cases".
 */
export function activeNavigationPath(path) {
  const stripped = stripLocale(path).replace(/\/$/, "") || "/";
  return stripped.startsWith("/cases") ? "/cases" : stripped;
}
