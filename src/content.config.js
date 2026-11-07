import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// Case pages are Markdown or MDX so the original prose, tables and inline
// markup survive unchanged; MDX is only used where a case embeds a component
// (the <Gallery /> lightbox). Entry ids are the raw file names without the
// extension, so URLs stay identical to the source project
// (e.g. /cases/Plants Store), regardless of the file type.
const generateId = ({ entry }) => entry.replace(/\.mdx?$/, "");

const casesRu = defineCollection({
  loader: glob({
    pattern: "*.{md,mdx}",
    base: "./src/content/cases/ru",
    generateId,
  }),
});

const casesEn = defineCollection({
  loader: glob({
    pattern: "*.{md,mdx}",
    base: "./src/content/cases/en",
    generateId,
  }),
});

export const collections = { casesRu, casesEn };
