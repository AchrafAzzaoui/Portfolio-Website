export const collections = ["work", "writing"] as const;
export type Collection = (typeof collections)[number];

export interface OutlineHeading {
  id: string;
  label: string;
  level: 2 | 3;
}

export const sectionSlugOptions = { prefix: "section-" };

interface Entry {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  featured: boolean;
  related: string[];
  hero?: { src: string; alt: string; caption?: string };
  body: string;
  outline: OutlineHeading[];
}

export interface WorkEntry extends Entry {
  collection: "work";
  format: "case-study" | "overview";
  role: string;
  stack: string[];
  outcome: string;
  links: { label: string; href: string }[];
}

export interface WritingEntry extends Entry {
  collection: "writing";
  format: "article" | "essay" | "note";
}

export interface ResourceEntry {
  collection: "resources";
  slug: string;
  title: string;
  description: string;
  tags: string[];
  draft: boolean;
  cover?: string;
  href?: string;
  body: string;
  outline: OutlineHeading[];
}

export type ContentEntry = WorkEntry | WritingEntry;
export interface PublishedContent {
  work: WorkEntry[];
  writing: WritingEntry[];
  resources: ResourceEntry[];
}

export const writingSectionSlugs = ["articles", "essays", "notes"] as const;
export type WritingSectionSlug = (typeof writingSectionSlugs)[number];

export function entryPath(collection: Collection, slug: string) {
  return `/${collection}/${slug}`;
}

export function resourcePath(slug: string) {
  return `/resources/${slug}`;
}

export function writingSectionPath(format: WritingEntry["format"]) {
  return `/writing/${format}s`;
}

export function isWritingSectionSlug(slug: string): slug is WritingSectionSlug {
  return (writingSectionSlugs as readonly string[]).includes(slug);
}

export function formatContentDate(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(value.length === 7 ? `${value}-01` : value));
}
