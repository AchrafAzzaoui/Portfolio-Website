import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import {
  collections, entryPath, isWritingSectionSlug, resourcePath,
  type Collection, type PublishedContent, type ResourceEntry,
} from "../src/content/model.ts";
import { readingOutline } from "./outline.ts";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().refine((value) => {
  if (!/^[1-9]\d{3}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/.test(value)) return false;
  const day = value.length === 7 ? `${value}-01` : value;
  return Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
}, "Use a real date in YYYY-MM or YYYY-MM-DD.");

const distinct = <T>(items: T[]) => new Set(items).size === items.length;
const imagePath = z.string().regex(/^\/(?:[\w-]+\/)*[\w.-]+\.(?:avif|gif|jpe?g|png|svg|webp)$/i);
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
    src: imagePath,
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

const resourceSchema = z.strictObject({
  title: text,
  description: text,
  slug,
  tags: z.array(slug).refine(distinct, "Tags must be unique.").default([]),
  draft: z.boolean().default(false),
  cover: imagePath.optional(),
  href: z.url({ protocol: /^https?$/ }).optional(),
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
    if (collection === "writing" && isWritingSectionSlug(metadata.slug)) {
      throw new Error("Slug is reserved for a writing section page.");
    }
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

function parseFrontMatter(filename: string, raw: string, label: string) {
  const source = raw.replace(/^\uFEFF/, "");
  const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)([\s\S]*)/m.exec(source);
  try {
    if (!match || match.index !== 0) throw new Error("Expected YAML front matter at the beginning.");
    const body = match[2].trim();
    if (!body) throw new Error("Expected a non-empty Markdown body.");
    return { fields: parse(match[1]) as unknown, body };
  } catch (error) {
    throw new Error(`${label}/${filename}: ${(error as Error).message}`);
  }
}

export function parseResource(filename: string, raw: string): ResourceEntry {
  try {
    const { fields, body } = parseFrontMatter(filename, raw, "content/resources");
    const metadata = resourceSchema.parse(fields);
    if (filename !== `${metadata.slug}.md`) throw new Error("Slug must match the .md filename.");
    return { collection: "resources", ...metadata, body, outline: metadata.draft ? [] : readingOutline(body) };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("content/resources/")) throw error;
    const details = error instanceof z.ZodError
      ? error.issues.map((issue) => `${issue.path.join(".") || "front matter"}: ${issue.message}`).join("; ")
      : (error as Error).message;
    throw new Error(`content/resources/${filename}: ${details}`);
  }
}

export function assembleResources(entries: ResourceEntry[]): ResourceEntry[] {
  const byPath = new Map<string, ResourceEntry>();
  for (const entry of entries) {
    const path = resourcePath(entry.slug);
    if (byPath.has(path)) throw new Error(`Duplicate content route: ${path}`);
    byPath.set(path, entry);
  }
  return [...byPath.values()]
    .filter((entry) => !entry.draft)
    .sort((a, b) => a.title.localeCompare(b.title) || a.slug.localeCompare(b.slug));
}

export function assembleContent(entries: ReturnType<typeof parseEntry>[]): PublishedContent {
  const byPath = new Map<string, ReturnType<typeof parseEntry>>();
  for (const entry of entries) {
    const path = entryPath(entry.collection, entry.slug);
    if (byPath.has(path)) throw new Error(`Duplicate content route: ${path}`);
    byPath.set(path, entry);
  }

  const result: PublishedContent = { work: [], writing: [], resources: [] };
  for (const [path, entry] of byPath) {
    if (entry.draft) continue;
    for (const related of entry.related) {
      const target = byPath.get(`/${related}`);
      if (`/${related}` === path) throw new Error(`${path}: an entry cannot link to itself as related.`);
      if (!target || target.draft) {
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

function markdownFiles(dir: string) {
  if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
  return readdirSync(dir).sort().filter((filename) => filename !== "README.md" && /\.mdx?$/i.test(filename));
}

export function loadContent(root: string, contentDirs = ["content"]) {
  const files: string[] = [];
  const entries = contentDirs.flatMap((contentDir) => collections.flatMap((collection) => {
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
  }));
  const resources = contentDirs.flatMap((contentDir) => {
    const dir = join(root, contentDir, "resources");
    return markdownFiles(dir).map((filename) => {
      const file = join(dir, filename);
      files.push(file);
      const entry = parseResource(filename, readFileSync(file, "utf8"));
      if (entry.cover && !statSync(join(root, "public", entry.cover), { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`content/resources/${filename}: cover image ${entry.cover} is missing from public/.`);
      }
      return entry;
    });
  });
  return { files, published: { ...assembleContent(entries), resources: assembleResources(resources) } };
}
