import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// Case pages are kept as Markdown so the original prose, tables and inline
// markup survive unchanged. Entry ids are the raw file names, so URLs stay
// identical to the source project (e.g. /cases/Plants Store).
const generateId = ({ entry }) => entry.replace(/\.md$/, "");

const casesRu = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/cases/ru",
    generateId,
  }),
});

const casesEn = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/cases/en",
    generateId,
  }),
});

export const collections = { casesRu, casesEn };
