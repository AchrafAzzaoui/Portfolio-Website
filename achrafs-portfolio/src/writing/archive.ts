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

export interface WritingArchiveQuery {
  subjects: string[];
  formats: WritingFormat[];
  view: WritingView;
  sort: WritingSort;
}

export const defaultArchiveQuery: WritingArchiveQuery = {
  subjects: [],
  formats: [],
  view: "list",
  sort: "newest",
};

const formatSet = new Set<string>(writingFormats);
const subjectPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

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
    description: "Books that have left a significant impression on me, and that I would recommend.",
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

export function displayWritingType(format: WritingFormat) {
  if (format === "article") return "Articles";
  if (format === "essay") return "Essays";
  return "Notes";
}

export function filterTriggerLabel(
  selected: string[],
  emptyLabel: string,
  pluralNoun: string,
  labelFor: (value: string) => string,
) {
  if (selected.length === 0) return emptyLabel;
  if (selected.length === 1) return labelFor(selected[0]);
  if (selected.length === 2) return `${labelFor(selected[0])} +1`;
  return `${selected.length} ${pluralNoun}`;
}

function parseFacetList(params: URLSearchParams, key: string, valid: (value: string) => boolean) {
  const seen = new Set<string>();
  const values: string[] = [];
  for (const raw of params.getAll(key)) {
    for (const part of raw.split(",")) {
      const value = part.trim();
      if (!value || value === "all" || !valid(value) || seen.has(value)) continue;
      seen.add(value);
      values.push(value);
    }
  }
  return values;
}

function orderedSubjects(subjects: string[]) {
  const present = new Set(subjects);
  const ordered = writingSubjects.filter((subject) => present.has(subject));
  const extras = subjects.filter((subject) => !writingSubjects.includes(subject as typeof writingSubjects[number])).sort();
  return [...ordered, ...extras];
}

function orderedFormats(formats: string[]) {
  return writingFormats.filter((format) => formats.includes(format));
}

export function parseArchiveSearch(params: URLSearchParams): WritingArchiveQuery {
  const view = params.get("view") ?? "list";
  const sort = params.get("sort") ?? "newest";
  return {
    subjects: orderedSubjects(parseFacetList(params, "subject", (value) => subjectPattern.test(value))),
    formats: orderedFormats(parseFacetList(params, "format", (value) => formatSet.has(value))),
    view: view === "grid" ? "grid" : "list",
    sort: sort === "oldest" ? "oldest" : "newest",
  };
}

export function archiveSearchParams(query: WritingArchiveQuery) {
  const params = new URLSearchParams();
  if (query.subjects.length > 0) params.set("subject", orderedSubjects(query.subjects).join(","));
  if (query.formats.length > 0) params.set("format", orderedFormats(query.formats).join(","));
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

function matchesSubjects(entry: WritingEntry, subjects: string[]) {
  return subjects.length === 0 || subjects.some((subject) => entry.tags.includes(subject));
}

function matchesFormats(entry: WritingEntry, formats: WritingFormat[]) {
  return formats.length === 0 || formats.includes(entry.format);
}

export function topicCounts(entries: WritingEntry[], formats: WritingFormat[]) {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    if (!matchesFormats(entry, formats)) continue;
    for (const tag of entry.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return counts;
}

export function typeCounts(entries: WritingEntry[], subjects: string[]) {
  const counts = new Map<WritingFormat, number>();
  for (const format of writingFormats) counts.set(format, 0);
  for (const entry of entries) {
    if (!matchesSubjects(entry, subjects)) continue;
    counts.set(entry.format, (counts.get(entry.format) ?? 0) + 1);
  }
  return counts;
}

export function filterAndSortWriting(entries: WritingEntry[], query: WritingArchiveQuery) {
  const filtered = entries.filter((entry) => (
    matchesSubjects(entry, query.subjects) && matchesFormats(entry, query.formats)
  ));
  return filtered.sort((a, b) => {
    const byDate = a.published.localeCompare(b.published) || a.slug.localeCompare(b.slug);
    return query.sort === "oldest" ? byDate : -byDate || a.slug.localeCompare(b.slug);
  });
}
