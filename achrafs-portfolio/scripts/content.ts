import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { projects } from "../src/data/projects.ts";
import { collections, entryPath, type Collection, type PublishedContent } from "../src/content/model.ts";
import { readingOutline } from "./outline.ts";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().refine((value) => {
  if (!/^[1-9]\d{3}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/.test(value)) return false;
  const day = value.length === 7 ? `${value}-01` : value;
  return Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
}, "Use a real date in YYYY-MM or YYYY-MM-DD.");

const distinct = <T>(items: T[]) => new Set(items).size === items.length;
const common = {
  title: text,
  description: text,
  slug,
  published: date,
  updated: date.optional(),
  tags: z.array(slug).min(1).refine(distinct, "Tags must be unique."),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  related: z.array(z.string().regex(/^(work|writing)\/[a-z0-9]+(?:-[a-z0-9]+)*$/))
    .refine(distinct, "Related entries must be unique.")
    .default([]),
  hero: z.strictObject({
    src: z.string().regex(/^\/(?:[\w-]+\/)*[\w.-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/i),
    alt: text,
    caption: text.optional(),
  }).optional(),
};

const workSchema = z.strictObject({
  ...common,
  format: z.enum(["case-study", "overview"]),
  role: text,
  stack: z.array(text).min(1).refine(distinct, "Stack entries must be unique."),
  outcome: text,
  links: z.array(z.strictObject({
    label: text,
    href: z.url({ protocol: /^https?$/ }),
  })).default([]),
});

const writingSchema = z.strictObject({
  ...common,
  format: z.enum(["article", "essay", "note"]),
});

export function parseEntry(collection: Collection, filename: string, raw: string) {
  const source = raw.replace(/^\uFEFF/, "");
  const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)([\s\S]*)/m.exec(source);

  try {
    if (!match || match.index !== 0) throw new Error("Expected YAML front matter at the beginning.");
    const body = match[2].trim();
    if (!body) throw new Error("Expected a non-empty Markdown body.");
    const fields: unknown = parse(match[1]);
    const metadata = collection === "work"
      ? { collection, ...workSchema.parse(fields) } as const
      : { collection, ...writingSchema.parse(fields) } as const;
    if (filename !== `${metadata.slug}.md`) throw new Error("Slug must match the .md filename.");
    if (metadata.updated && metadata.updated < metadata.published.slice(0, metadata.updated.length)) {
      throw new Error("Updated date must not precede the publication date.");
    }
    if (metadata.draft && metadata.featured) throw new Error("A draft cannot be featured.");
    const outline = metadata.draft || metadata.format === "overview" ? [] : readingOutline(body);
    return { ...metadata, body, outline };
  } catch (error) {
    const details = error instanceof z.ZodError
      ? error.issues.map((issue) => `${issue.path.join(".") || "front matter"}: ${issue.message}`).join("; ")
      : (error as Error).message;
    throw new Error(`content/${collection}/${filename}: ${details}`);
  }
}

export function assembleContent(
  entries: ReturnType<typeof parseEntry>[],
  legacySlugs: string[] = projects.map((project) => project.slug),
): PublishedContent {
  const legacyPaths = new Set(legacySlugs.map((item) => entryPath("work", item)));
  const byPath = new Map<string, ReturnType<typeof parseEntry>>();
  for (const entry of entries) {
    const path = entryPath(entry.collection, entry.slug);
    if (byPath.has(path)) throw new Error(`Duplicate content route: ${path}`);
    byPath.set(path, entry);
  }

  const result: PublishedContent = { work: [], writing: [] };
  for (const [path, entry] of byPath) {
    if (entry.draft) continue;
    for (const related of entry.related) {
      const target = byPath.get(`/${related}`);
      if (`/${related}` === path) throw new Error(`${path}: an entry cannot link to itself as related.`);
      if (target?.draft || (!target && !legacyPaths.has(`/${related}`))) {
        throw new Error(`${path}: related entry ${related} is not published.`);
      }
    }
    if (entry.collection === "work") result.work.push(entry);
    else result.writing.push(entry);
  }

  for (const collection of collections) {
    result[collection].sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  }
  return result;
}

export function loadContent(root: string, contentDir = "content") {
  const files: string[] = [];
  const entries = collections.flatMap((collection) => {
    const dir = join(root, contentDir, collection);
    return readdirSync(dir).sort().filter((filename) => filename !== "README.md" && /\.mdx?$/i.test(filename)).map((filename) => {
      const file = join(dir, filename);
      files.push(file);
      const entry = parseEntry(collection, filename, readFileSync(file, "utf8"));
      if (entry.hero && !statSync(join(root, "public", entry.hero.src), { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`content/${collection}/${filename}: hero image ${entry.hero.src} is missing from public/.`);
      }
      return entry;
    });
  });
  return { files, published: assembleContent(entries) };
}
