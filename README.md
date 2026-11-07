# shime.su — Astro

Standalone Astro port of the previous Nuxt site. Page structure, content,
routing, i18n and the static visual design were migrated. No client-side
JavaScript and no UI frameworks.

## Styling

The old project styled everything with Tailwind. The Tailwind utilities are
translated to plain, modern CSS. Everything that belongs to a component lives
in the `<style>` block of that `.astro` component (Astro scoped styles), while
only truly global CSS stays in `src/styles/` (imported once from
`BaseLayout.astro`):

| File | Contents |
| --- | --- |
| `global.css` | Entry point: imports the files below |
| `tokens.css` | CSS custom properties: colours, fonts, type scale, spacing, radii, shadows |
| `fonts.css` | Self-hosted `@font-face` rules for PP Neue Montreal (`public/fonts/`) |
| `reset.css` | The parts of Tailwind's preflight that affect layout |
| `base.css` | `body` typography, `.container`, `.button` primitives shared by header and footer |
| `view-transitions.css` | Cross-document view transitions (`nav-pill`, `site-header`) |
| `content.css` | Prose rules of the old `.content` block, markdown body, page block spacing |

Component styles live next to their markup: `BaseLayout.astro` (page shell),
`TheHeader.astro`, `TheFooter.astro`, `Navigation.astro`, `MobileMenu.astro`,
`LanguageSwitcher.astro`, `ContactsBlock.astro`, `ProjectCard.astro`,
`WorkItem.astro`, `Gallery.astro`, `pages/*.astro` and `pages/404.astro`.

The old layouts are represented by a `layout` prop on `BaseLayout`
(`main` for the home page, `content` for case pages, `error` for 404,
`default` everywhere else) and a `data-layout` attribute on `.page`.

## Requirements

- Node.js 18.20+ / 20.3+ / 22+
- Astro 5 with `@astrojs/mdx` (for case pages that embed components)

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
├── astro.config.mjs          # Astro + built-in i18n routing + MDX
├── package.json              # astro + @astrojs/mdx
├── public/
│   ├── docs/                 # CV PDFs referenced from the dictionaries
│   ├── fonts/                # self-hosted PP Neue Montreal (woff2)
│   └── image/                # images used by pages and case galleries
└── src/
    ├── components/
    │   ├── ContactsBlock.astro
    │   ├── Gallery.astro     # image grid + popover lightbox, no JavaScript
    │   ├── LanguageSwitcher.astro
    │   ├── MobileMenu.astro
    │   ├── Navigation.astro
    │   ├── ProjectCard.astro
    │   ├── TheFooter.astro
    │   ├── TheHeader.astro
    │   ├── WorkItem.astro
    │   └── pages/            # per-page content components
    ├── content/
    │   └── cases/{ru,en}/*.{md,mdx} # case pages, text preserved from Nuxt content
    ├── content.config.js     # Astro content collections (md + mdx globs, no schema)
    ├── data/
    │   ├── navigation.js     # navigation entries and the active-route helper
    │   ├── pages.js          # per-locale page copy and SEO meta
    │   ├── site.js           # contacts, update date, verification meta
    │   └── work.js           # experience entries
    ├── i18n/
    │   ├── en.js
    │   ├── ru.js
    │   └── index.js          # t(), getLocale(), localeStaticPaths(), localizePath()
    ├── layouts/
    │   └── BaseLayout.astro
    ├── styles/               # global CSS only (component CSS lives in the components)
    │   ├── global.css        # imports the files below
    │   ├── fonts.css         # @font-face for the self-hosted PP Neue Montreal
    │   ├── tokens.css
    │   ├── reset.css
    │   ├── base.css
    │   ├── view-transitions.css
    │   └── content.css
    └── pages/                # routes
        ├── 404.astro
        └── [...lang]/        # one file per page, serves both locales
            ├── index.astro       # /            + /en
            ├── experience.astro  # /experience  + /en/experience
            ├── me.astro          # /me          + /en/me
            ├── posts.astro       # /posts       + /en/posts
            └── cases/
                ├── index.astro   # /cases       + /en/cases
                └── [slug].astro  # /cases/<id>  + /en/cases/<id>
```

Pages are not duplicated per language: the optional `[...lang]` rest segment is
filled by `localeStaticPaths()`, so a single file renders both the unprefixed
default-locale route and the `/en` one.

## i18n

- `defaultLocale: "ru"`, `locales: ["ru", "en"]`, `prefixDefaultLocale: false`.
- Dictionaries are plain JS modules in `src/i18n/`, with the same keys and the
  same strings as the source `i18n/locales/*.ts` files.
- `useTranslations(lang)` returns a `t("nav.cases")` helper.
- `localizePath(path, lang)` and `switchLocalePath(pathname, lang)` build
  language-aware links, so the language switcher always points to the same page
  in the other language (and never to a non-existent route).
- `getLocale(Astro)` is the single source of truth for the current language: it
  reads the `[...lang]` route parameter and falls back to the locale prefix of
  the URL (`getLocaleFromPath(pathname)`). `BaseLayout` uses it as well, so a
  page and its layout can never disagree.
- `localeStaticPaths()` / `localeParam(lang)` produce the `getStaticPaths()`
  params of the `[...lang]` segment (the default locale maps to `undefined`,
  i.e. an unprefixed URL), which is what removes the duplicated `/en` pages.
- `normalizePath()` / `decodePath()` keep derived links identical to the source
  URLs: prerendered routes report `Astro.url.pathname` percent-encoded and with
  a trailing slash, while `href()` encodes links once.

## Cookie / browser language

Not implemented yet. The site is a static build (no adapter), and
`Astro.cookies.set()` in a prerendered page is silently ignored, so the
`i18n_redirected` cookie the Nuxt source used would need either a small inline
script or an SSR adapter plus middleware.

## Content

Case pages live as Markdown or MDX in `src/content/cases/{ru,en}/`. Entry ids are
the raw file names without the extension, so `/cases/Plants Store` stays
`/cases/Plants Store` (`encodeURI` is applied in links) whether the file is
`.md` or `.mdx`.

Pages that show screenshots are `.mdx`, so they can embed the gallery component:

```mdx
---
title: Marketplace
---

import Gallery from "../../../components/Gallery.astro";

<Gallery
  id="marketplace"
  images={[
    { large: "/image/cases/nvst/image-2.jpg", alt: "Landing page" },
    { large: "/image/cases/nvst/image-2.jpg", thumb: "/image/cases/nvst/image-2.jpg", alt: "Landing page" },
  ]}
/>
```

`id` must be unique per page (it becomes the popover/slide ids), `large` is the
full-size image, `thumb` is optional (it falls back to `large`) and `alt` is
optional. The component renders a preview grid and a full-screen lightbox built
on the native Popover API: clicking a preview opens the popover, Esc or the ×
button closes it, and the previous/next arrows are plain in-page anchors
(`#<id>-slide-<n>`) into a scroll-snap container. No JavaScript is involved.

Note: an `.mdx` file must not declare a `layout` field in its frontmatter —
`@astrojs/mdx` treats it as a real layout import (`import Layout from "project"`)
and the build fails. Case pages get their layout from `BaseLayout` in
`cases/[slug].astro` instead, so the field was dropped from the converted files.

## Not migrated (out of scope for this stage)

All client-side behaviour and motion: header scroll state (`isScrolled`
background), logo tooltip, hover tooltips, the PrismaticBackground canvas on
the home page, the 2-column gallery masonry and tag filtering (`?tag=`),
`scroll-behavior: smooth`, transitions/hover animations (`TheButton` scale,
`motion-v` layout/link animations), and icon rendering on project cards
(Devicon set). Analytics (Umami), sitemap, robots, image optimisation and
browser language detection/cookie redirects are also still missing.

Some of the old interactive bits were rebuilt without JavaScript instead: the
language switcher, the footer contacts panel (both native popovers, so Esc and
light-dismiss come for free), the mobile menu (a full-screen popover opened by
the header burger), the case-page image gallery (`Gallery.astro`: a popover
lightbox with an anchor-driven scroll-snap slider), and the visibility of the
scroll-to-top link (a CSS scroll-driven animation that also keeps it hidden on
pages that do not scroll).

Fonts: PP Neue Montreal is self-hosted. The source loaded it (and "Inter")
through `@nuxt/fonts` without any files in the repository; the port serves the
original OTFs of the old project (Thin 100, Medium 500, Bold 700, full Latin +
Cyrillic), repacked to woff2 in `public/fonts/` and declared in
`src/styles/fonts.css`, so no request ever leaves for Google Fonts. `Inter` is
kept in the `--font-sans` stack only as an optional fallback — nothing on the
site renders with it, because `body` uses `--font-neue`.
