import assert from "node:assert/strict";
import { test } from "node:test";
import { parseResource } from "./content.ts";
import type { ResourceEntry } from "../src/content/model.ts";
import {
  filterResources,
  parseResourceSearch,
  resourceSearchParams,
  tagsInUse,
} from "../src/resources/archive.ts";

function resource(slug: string, extra = ""): ResourceEntry {
  return parseResource(`${slug}.md`, `---
title: ${slug}
description: Example description
slug: ${slug}
${extra}
---
Example review.`);
}

test("derives resource tags from published entries and ignores unknown query values", () => {
  const entries = [
    resource("systems-resource", "tags: [systems, pedagogy]"),
    resource("plain-resource"),
    resource("tools-resource", "tags: [tools]"),
  ];
  assert.deepEqual(tagsInUse(entries), ["pedagogy", "systems", "tools"]);
  assert.deepEqual(tagsInUse([]), []);
  assert.deepEqual(parseResourceSearch(new URLSearchParams()), []);
  assert.deepEqual(parseResourceSearch(new URLSearchParams("tag=systems,pedagogy")), ["pedagogy", "systems"]);
  assert.deepEqual(parseResourceSearch(new URLSearchParams("tag=Not Valid&tag=all")), []);
  assert.equal(resourceSearchParams([]).toString(), "");
  assert.equal(resourceSearchParams(["tools", "systems"]).toString(), "tag=systems%2Ctools");
  assert.deepEqual(
    filterResources(entries, ["systems"]).map(({ slug }) => slug),
    ["systems-resource"],
  );
  assert.deepEqual(
    filterResources(entries, ["systems", "tools"]).map(({ slug }) => slug),
    ["systems-resource", "tools-resource"],
  );
});
