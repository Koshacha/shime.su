import { useTranslations } from "../i18n/index.js";
import { contacts } from "../data/site.js";
import {
  SITE_NAMES,
  SITE_URL,
  absoluteUrl,
  localizedAbsoluteUrl,
  type Locale,
} from "./index";

export type JsonLdNode = Record<string, unknown>;

export interface StructuredDataGraph {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface StructuredDataPageOptions {
  lang: Locale;
  /** Plain page name for the entity (not the branded SERP title). */
  name?: string;
  description?: string;
}

export interface CaseStructuredDataOptions {
  lang: Locale;
  slug: string;
  /** The case's own title from frontmatter (not the branded meta title). */
  title: string;
  description?: string;
  image?: string;
  datePublished?: unknown;
  dateModified?: unknown;
  tags?: readonly string[];
}

/** Stable site-wide @id values shared across all graph nodes. */
export const STRUCTURED_DATA_IDS = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
} as const;

export function webpageId(canonical: string): string {
  return `${canonical}#webpage`;
}

export function articleId(canonical: string): string {
  return `${canonical}#article`;
}

export function breadcrumbId(canonical: string): string {
  return `${canonical}#breadcrumb`;
}

const PERSON_KNOWS_ABOUT = [
  "Vue.js",
  "Nuxt",
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "NestJS",
  "Node.js",
  "PHP",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "1C-Bitrix",
];

function navLabels(lang: Locale) {
  const { t } = useTranslations(lang);
  return {
    home: t("nav.home"),
    cases: t("nav.cases"),
    experience: t("nav.experience"),
  };
}

/**
 * Normalizes frontmatter dates (Date objects or strings) to YYYY-MM-DD.
 * Returns undefined when the value cannot be parsed.
 */
export function normalizeDate(value: unknown): string | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? undefined
      : value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) {
      return undefined;
    }
    const isoDay = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoDay) {
      return isoDay[1];
    }
    const parsed = new Date(trimmed);
    return Number.isNaN(parsed.getTime())
      ? undefined
      : parsed.toISOString().slice(0, 10);
  }
  return undefined;
}

function absoluteAssetUrl(path: string): string {
  const trimmed = path.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : absoluteUrl(trimmed);
}

/**
 * Serializes a JSON-LD graph for safe embedding inside a script tag.
 */
export function serializeStructuredData(graph: StructuredDataGraph): string {
  return JSON.stringify(graph)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function buildWebSiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": STRUCTURED_DATA_IDS.website,
    url: `${SITE_URL}/`,
    name: SITE_NAMES.ru,
    alternateName: [SITE_NAMES.en, "shime.su"],
    inLanguage: ["ru", "en"],
    publisher: { "@id": STRUCTURED_DATA_IDS.person },
  };
}

function buildPersonNode(): JsonLdNode {
  const sameAs = (contacts.elsewhereLinks ?? [])
    .map((link: { value?: string }) => link.value)
    .filter((value: unknown): value is string => Boolean(value));

  return {
    "@type": "Person",
    "@id": STRUCTURED_DATA_IDS.person,
    name: SITE_NAMES.ru,
    alternateName: SITE_NAMES.en,
    url: `${SITE_URL}/`,
    jobTitle: "Frontend Developer",
    knowsAbout: PERSON_KNOWS_ABOUT,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function globalNodes(): JsonLdNode[] {
  return [buildWebSiteNode(), buildPersonNode()];
}

function buildWebPageNode({
  type = "WebPage",
  canonical,
  name,
  description,
  lang,
  breadcrumb,
  mainEntity,
}: {
  type?: "WebPage" | "CollectionPage";
  canonical: string;
  name: string;
  description?: string;
  lang: Locale;
  breadcrumb?: string;
  mainEntity?: string;
}): JsonLdNode {
  return {
    "@type": type,
    "@id": webpageId(canonical),
    url: canonical,
    name,
    ...(description ? { description } : {}),
    inLanguage: lang,
    isPartOf: { "@id": STRUCTURED_DATA_IDS.website },
    about: { "@id": STRUCTURED_DATA_IDS.person },
    ...(breadcrumb ? { breadcrumb: { "@id": breadcrumb } } : {}),
    ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}),
  };
}

export function buildBreadcrumbListNode(
  canonical: string,
  items: readonly BreadcrumbItem[]
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(canonical),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildHomeStructuredData({
  lang,
  name = SITE_NAMES[lang] ?? SITE_NAMES.ru,
  description = "",
}: StructuredDataPageOptions): StructuredDataGraph {
  const canonical = localizedAbsoluteUrl("/", lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...globalNodes(),
      buildWebPageNode({
        type: "WebPage",
        canonical,
        name,
        description,
        lang,
      }),
    ],
  };
}

export function buildCasesStructuredData({
  lang,
  name,
  description = "",
}: StructuredDataPageOptions): StructuredDataGraph {
  const labels = navLabels(lang);
  const canonical = localizedAbsoluteUrl("/cases", lang);
  const breadcrumb = buildBreadcrumbListNode(canonical, [
    { name: labels.home, url: localizedAbsoluteUrl("/", lang) },
    { name: labels.cases, url: canonical },
  ]);

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...globalNodes(),
      buildWebPageNode({
        type: "CollectionPage",
        canonical,
        name: name ?? labels.cases,
        description,
        lang,
        breadcrumb: breadcrumbId(canonical),
      }),
      breadcrumb,
    ],
  };
}

export function buildExperienceStructuredData({
  lang,
  name,
  description = "",
}: StructuredDataPageOptions): StructuredDataGraph {
  const labels = navLabels(lang);
  const canonical = localizedAbsoluteUrl("/experience", lang);
  const breadcrumb = buildBreadcrumbListNode(canonical, [
    { name: labels.home, url: localizedAbsoluteUrl("/", lang) },
    { name: labels.experience, url: canonical },
  ]);

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...globalNodes(),
      buildWebPageNode({
        type: "WebPage",
        canonical,
        name: name ?? labels.experience,
        description,
        lang,
        breadcrumb: breadcrumbId(canonical),
      }),
      breadcrumb,
    ],
  };
}

export function buildCaseStructuredData({
  lang,
  slug,
  title,
  description = "",
  image,
  datePublished,
  dateModified,
  tags = [],
}: CaseStructuredDataOptions): StructuredDataGraph {
  const labels = navLabels(lang);
  const canonical = localizedAbsoluteUrl(`/cases/${slug}`, lang);
  const pageNodeId = webpageId(canonical);
  const articleNodeId = articleId(canonical);
  const crumbNodeId = breadcrumbId(canonical);
  const imagePath = typeof image === "string" ? image.trim() : "";
  const published = normalizeDate(datePublished);
  const modified = normalizeDate(dateModified);
  const keywords = tags
    .map((tag) => tag.trim())
    .filter(Boolean)
    .join(", ");

  const article: JsonLdNode = {
    "@type": "Article",
    "@id": articleNodeId,
    headline: title,
    ...(description ? { description } : {}),
    ...(imagePath ? { image: absoluteAssetUrl(imagePath) } : {}),
    author: { "@id": STRUCTURED_DATA_IDS.person },
    creator: { "@id": STRUCTURED_DATA_IDS.person },
    publisher: { "@id": STRUCTURED_DATA_IDS.person },
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    inLanguage: lang,
    mainEntityOfPage: { "@id": pageNodeId },
    isPartOf: { "@id": STRUCTURED_DATA_IDS.website },
    ...(keywords ? { keywords } : {}),
    articleSection: lang === "en" ? "Case Studies" : "Кейсы",
  };

  const breadcrumb = buildBreadcrumbListNode(canonical, [
    { name: labels.home, url: localizedAbsoluteUrl("/", lang) },
    { name: labels.cases, url: localizedAbsoluteUrl("/cases", lang) },
    { name: title, url: canonical },
  ]);

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...globalNodes(),
      buildWebPageNode({
        type: "WebPage",
        canonical,
        name: title,
        description,
        lang,
        breadcrumb: crumbNodeId,
        mainEntity: articleNodeId,
      }),
      article,
      breadcrumb,
    ],
  };
}
