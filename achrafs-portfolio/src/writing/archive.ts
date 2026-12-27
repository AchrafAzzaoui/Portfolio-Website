import type { WritingEntry } from "../content/model";

export const writingFormats = ["article", "essay", "note"] as const;
export const writingSubjects = [
  "systems",
  "engineering",
  "ai",
  "society",
  "philosophy",
  "politics",
  "personal",
] as const;

export type WritingFormat = (typeof writingFormats)[number];
export type WritingView = "list" | "grid";
export type WritingSort = "newest" | "oldest";
export type WritingFormatFilter = "all" | WritingFormat;

export interface WritingArchiveQuery {
  subject: string;
  format: WritingFormatFilter;
  view: WritingView;
  sort: WritingSort;
}

export const defaultArchiveQuery: WritingArchiveQuery = {
  subject: "all",
  format: "all",
  view: "list",
  sort: "newest",
};

const formatSet = new Set<string>(writingFormats);

export const writingSections = [
  {
    slug: "articles",
    format: "article",
    title: "Articles",
    description: "Longer technical writing on systems, engineering, and applied AI.",
    empty: "No articles have been published yet.",
  },
  {
    slug: "essays",
    format: "essay",
    title: "Essays",
    description: "Long-form writing with a point of view.",
    empty: "No essays have been published yet.",
  },
  {
    slug: "notes",
    format: "note",
    title: "Notes",
    description: "Short notes on things I am still working through.",
    empty: "No notes have been published yet.",
  },
] as const;

export const writingMenu = [
  {
    to: "/writing",
    title: "All writing",
    description: "Articles, essays, and notes in one place.",
    icon: "library",
  },
  {
    to: "/writing/articles",
    title: "Articles",
    description: writingSections[0].description,
    icon: "article",
  },
  {
    to: "/writing/essays",
    title: "Essays",
    description: writingSections[1].description,
    icon: "essay",
  },
  {
    to: "/writing/notes",
    title: "Notes",
    description: writingSections[2].description,
    icon: "note",
  },
  {
    to: "/library",
    title: "Library",
    description: "Books I have read and recommend.",
    icon: "book",
  },
] as const;

export function writingSectionBySlug(slug: string) {
  return writingSections.find((section) => section.slug === slug);
}

export function displayWritingLabel(value: string) {
  if (value === "ai") return "AI";
  if (value === "all") return "All";
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, " ");
}

export function parseArchiveSearch(params: URLSearchParams): WritingArchiveQuery {
  const subject = params.get("subject")?.trim() || "all";
  const format = params.get("format") ?? "all";
  const view = params.get("view") ?? "list";
  const sort = params.get("sort") ?? "newest";
  return {
    subject: subject === "all" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(subject) ? subject : "all",
    format: formatSet.has(format) ? format as WritingFormat : "all",
    view: view === "grid" ? "grid" : "list",
    sort: sort === "oldest" ? "oldest" : "newest",
  };
}

export function archiveSearchParams(query: WritingArchiveQuery) {
  const params = new URLSearchParams();
  if (query.subject !== "all") params.set("subject", query.subject);
  if (query.format !== "all") params.set("format", query.format);
  if (query.view !== "list") params.set("view", query.view);
  if (query.sort !== "newest") params.set("sort", query.sort);
  return params;
}

export function subjectsInUse(entries: WritingEntry[]) {
  const present = new Set(entries.flatMap((entry) => entry.tags));
  const ordered = writingSubjects.filter((subject) => present.has(subject));
  const extras = [...present].filter((subject) => !writingSubjects.includes(subject as typeof writingSubjects[number])).sort();
  return [...ordered, ...extras];
}

export function formatsInUse(entries: WritingEntry[]) {
  return writingFormats.filter((format) => entries.some((entry) => entry.format === format));
}

export function filterAndSortWriting(entries: WritingEntry[], query: WritingArchiveQuery) {
  const filtered = entries.filter((entry) => {
    if (query.subject !== "all" && !entry.tags.includes(query.subject)) return false;
    if (query.format !== "all" && entry.format !== query.format) return false;
    return true;
  });
  return filtered.sort((a, b) => {
    const byDate = a.published.localeCompare(b.published) || a.slug.localeCompare(b.slug);
    return query.sort === "oldest" ? byDate : -byDate || a.slug.localeCompare(b.slug);
  });
}
