import assert from "node:assert/strict";
import { test } from "node:test";
import { parseEntry } from "./content.ts";
import { readingOutline } from "./outline.ts";

const prose = "A paragraph contributes meaningful reading text. ".repeat(80);

test("derives unique reading anchors and includes only H2s and their H3s", () => {
  const body = [
    "### Out of outline", "## A *formatted* title", prose, "### Résumé", "#### Too deep",
    "## A **formatted** title", "A note.[^x]\n\n[^x]: Footnote text.",
  ].join("\n\n");
  assert.deepEqual(readingOutline(body), [
    { id: "section-a-formatted-title", label: "A formatted title", level: 2 },
    { id: "section-résumé", label: "Résumé", level: 3 },
    { id: "section-a-formatted-title-1", label: "A formatted title", level: 2 },
  ]);
});

test("requires both substantial reading text and multiple sections", () => {
  assert.deepEqual(readingOutline("## Start\n\nShort.\n\n## End\n\nShort."), []);
  assert.deepEqual(readingOutline(`## Start\n\n${prose}`), []);
  assert.deepEqual(readingOutline(`## Start\n\n\`\`\`\n${prose}\n\`\`\`\n\n## End`), []);
});

test("short project format never gets an outline, even if it has enough prose", () => {
  const work = (format: string) => parseEntry("work", "fixture.md", `---
title: Fixture
description: An outline test
slug: fixture
published: 2026-03
format: ${format}
tags: [engineering]
role: Implementer
stack: [React]
outcome: Tested an outline
---
## First

${prose}

## Second

End.`);

  assert.deepEqual(work("overview").outline, []);
  assert.equal(work("case-study").outline.length, 2);
});
