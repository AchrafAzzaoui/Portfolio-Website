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
    subject: "all", format: "all", view: "list", sort: "newest",
  });
  assert.deepEqual(parseArchiveSearch(new URLSearchParams("subject=systems&format=essay&view=grid&sort=oldest")), {
    subject: "systems", format: "essay", view: "grid", sort: "oldest",
  });
  assert.deepEqual(parseArchiveSearch(new URLSearchParams("subject=Not Valid&format=blog&view=cards&sort=popular")), {
    subject: "all", format: "all", view: "list", sort: "newest",
  });
  assert.equal(archiveSearchParams({ subject: "all", format: "all", view: "list", sort: "newest" }).toString(), "");
  assert.equal(
    archiveSearchParams({ subject: "ai", format: "note", view: "grid", sort: "oldest" }).toString(),
    "subject=ai&format=note&view=grid&sort=oldest",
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
    filterAndSortWriting(entries, { subject: "all", format: "all", view: "list", sort: "newest" }).map(({ slug }) => slug),
    ["newest-note", "essay", "article"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subject: "society", format: "essay", view: "grid", sort: "oldest" }).map(({ slug }) => slug),
    ["essay"],
  );
  assert.deepEqual(
    filterAndSortWriting(entries, { subject: "all", format: "all", view: "list", sort: "oldest" }).map(({ slug }) => slug),
    ["article", "essay", "newest-note"],
  );
});
