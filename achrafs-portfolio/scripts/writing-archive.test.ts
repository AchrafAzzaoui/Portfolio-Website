import assert from "node:assert/strict";
import { test } from "node:test";
import { parseEntry } from "./content.ts";
import type { WritingEntry } from "../src/content/model.ts";
import {
  archiveSearchParams,
  filterAndSortWriting,
  formatsInUse,
  parseArchiveSearch,
  subjectsInUse,
} from "../src/writing/archive.ts";

function writing(slug: string, extra: { format?: string; tags?: string; date?: string; hero?: string } = {}): WritingEntry {
  const entry = parseEntry("writing", `${slug}.md`, `---
title: ${slug}
description: Example description
slug: ${slug}
published: ${extra.date ?? "2024-02"}
format: ${extra.format ?? "article"}
tags: [${extra.tags ?? "systems"}]
${extra.hero ?? ""}
---
Example body.`);
  if (entry.collection !== "writing") throw new Error("Expected a writing entry.");
  return entry;
}

test("parses archive query defaults and ignores unknown values", () => {
  assert.deepEqual(parseArchiveSearch(new URLSearchParams()), {
    subjects: [], formats: [], view: "list", sort: "newest",
  });
  assert.deepEqual(parseArchiveSearch(new URLSearchParams("subject=systems&format=essay&view=grid&sort=oldest")), {
    subjects: ["systems"], formats: ["essay"], view: "grid", sort: "oldest",
  });
  assert.deepEqual(parseArchiveSearch(new URLSearchParams("subject=society,ai&format=note,essay")), {
    subjects: ["ai", "society"], formats: ["essay", "note"], view: "list", sort: "newest",
  });
  assert.deepEqual(parseArchiveSearch(new URLSearchParams("subject=Not Valid&format=blog&view=cards&sort=popular")), {
    subjects: [], formats: [], view: "list", sort: "newest",
  });
  assert.equal(archiveSearchParams({ subjects: [], formats: [], view: "list", sort: "newest" }).toString(), "");
  assert.equal(
    archiveSearchParams({ subjects: ["ai"], formats: ["note"], view: "grid", sort: "oldest" }).toString(),
    "subject=ai&format=note&view=grid&sort=oldest",
  );
  assert.equal(
    archiveSearchParams({ subjects: ["society", "ai"], formats: ["note", "essay"], view: "list", sort: "newest" }).toString(),
    "subject=ai%2Csociety&format=essay%2Cnote",
  );
});

test("filters by subject and format, sorts newest first by default, and lists only used facets", () => {
  const entries = [
    writing("newest-note", { format: "note", tags: "systems", date: "2026-08" }),
    writing("essay", { format: "essay", tags: "society, personal", date: "2026-06" }),
    writing("article", { format: "article", tags: "engineering, ai", date: "2026-03" }),
  ];
  assert.deepEqual(subjectsInUse(entries), ["systems", "engineering", "ai", "society", "personal"]);
  assert.deepEqual(formatsInUse(entries), ["article", "essay", "note"]);
  assert.deepEqual(
    filterAndSortWriting(entries, { subjects: [], formats: [], view: "list", sort: "newest" }).map(({ slug }) => slug),
    ["newest-note", "essay", "article"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subjects: ["society"], formats: ["essay"], view: "grid", sort: "oldest" }).map(({ slug }) => slug),
    ["essay"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subjects: ["society", "systems"], formats: [], view: "list", sort: "newest" }).map(({ slug }) => slug),
    ["newest-note", "essay"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subjects: [], formats: ["article", "note"], view: "list", sort: "oldest" }).map(({ slug }) => slug),
    ["article", "newest-note"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subjects: [], formats: [], view: "list", sort: "oldest" }).map(({ slug }) => slug),
    ["article", "essay", "newest-note"],
  );
});
