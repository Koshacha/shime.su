import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";

// URL scheme is preserved from the source Nuxt project:
//   strategy "prefix_except_default", defaultLocale "ru"
//   RU: /, /cases, /cases/<case>, /experience, /me, /posts
//   EN: /en, /en/cases, /en/cases/<case>, /en/experience, /en/me, /en/posts
export default defineConfig({
  site: "https://shime.su",

  i18n: {
    defaultLocale: "ru",
    locales: ["ru", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [mdx()],
});