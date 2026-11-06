# shime.su — Astro

Standalone Astro port of the previous Nuxt site. Only page structure, content,
routing and i18n were migrated. No styling, no client-side JavaScript, no UI
frameworks.

## Requirements

- Node.js 18.20+ / 20.3+ / 22+
- Astro 5 (the only dependency)

## Commands

```bash
npm install     # or pnpm install / yarn
npm run dev     # local dev server
npm run build   # production build
npm run preview # preview the build
```

## URL scheme

URLs are identical to the source project (`prefix_except_default`, default
locale is Russian, so Russian URLs are unprefixed):

| Page | RU | EN |
| --- | --- | --- |
| Home | `/` | `/en` |
| Projects | `/cases` | `/en/cases` |
| Project detail | `/cases/<file name>` | `/en/cases/<file name>` |
| Experience | `/experience` | `/en/experience` |
| Profile | `/me` | `/en/me` |
| Posts | `/posts` | `/en/posts` |
| Not found | `/404` | — |

## Structure

```
astro/
├── astro.config.mjs          # Astro + built-in i18n routing
├── package.json              # single dependency: astro
├── public/
│   ├── docs/                 # CV PDFs referenced from the dictionaries
│   └── image/                # images used by pages and case galleries
└── src/
    ├── components/
    │   ├── ContactsBlock.astro
    │   ├── LanguageSwitcher.astro
    │   ├── Navigation.astro
    │   ├── ProjectCard.astro
    │   ├── TheFooter.astro
    │   ├── TheHeader.astro
    │   ├── WorkItem.astro
    │   └── pages/            # per-page content components
    ├── content/
    │   └── cases/{ru,en}/*.md # case pages, text preserved from Nuxt content
    ├── content.config.js     # Astro content collections (globs, no schema)
    ├── data/
    │   ├── pages.js          # per-locale page copy and SEO meta
    │   ├── site.js           # contacts, update date, verification meta
    │   └── work.js           # experience entries
    ├── i18n/
    │   ├── en.js
    │   ├── ru.js
    │   └── index.js          # t(), localizePath(), switchLocalePath()
    ├── layouts/
    │   └── BaseLayout.astro
    └── pages/                # routes (RU unprefixed, EN under /en)
```

## i18n

- `defaultLocale: "ru"`, `locales: ["ru", "en"]`, `prefixDefaultLocale: false`.
- Dictionaries are plain JS modules in `src/i18n/`, with the same keys and the
  same strings as the source `i18n/locales/*.ts` files.
- `useTranslations(lang)` returns a `t("nav.cases")` helper.
- `localizePath(path, lang)` and `switchLocalePath(pathname, lang)` build
  language-aware links, so the language switcher always points to the same page
  in the other language (and never to a non-existent route).
- `Astro.currentLocale` (Astro built-in) is also available; `BaseLayout` uses it
  when a page does not pass `lang` explicitly.

## Content

Case pages live as Markdown in `src/content/cases/{ru,en}/`. Entry ids are the
raw file names, so `/cases/Plants Store` stays `/cases/Plants Store`
(`encodeURI` is applied in links). The only transformation applied to the
source Markdown was converting the `::gallery` MDC blocks into plain
`<figure>` + `<img>` markup, because the gallery component was a Vue/Fancybox
component.

## Not migrated (out of scope for this stage)

Styles and design, animations, tag filtering (`?tag=`), icon rendering, Fancybox
lightbox, mobile menu toggle, logo tooltip, hover popovers, scroll-to-top
script, analytics (Umami), sitemap, robots, image optimisation, fonts, browser
language detection/cookie redirects.
