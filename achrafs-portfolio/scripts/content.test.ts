import assert from "node:assert/strict";
import { test } from "node:test";
import { assembleContent, assembleResources, parseEntry, parseResource } from "./content.ts";
import { getSitePages, metadataTags } from "../src/routes/metadata.ts";

const writing = (slug: string, extra = "", date = "2024-02-29", format = "article") =>
  parseEntry("writing", `${slug}.md`, `---
title: "Example & test"
description: Example description
slug: ${slug}
published: ${date}
format: ${format}
tags: [systems]
${extra}
---
## First heading

Example body.`);

const work = (slug: string, extra = "") => parseEntry("work", `${slug}.md`, `---
title: Work example
description: Example description
slug: ${slug}
published: 2024-02
format: overview
tags: [engineering]
role: Implementer
stack: [React]
outcome: Validated implementation
${extra}
---
Example body.`);

test("checks shared fields, real dates, slugs, formats and project fields", () => {
  assert.throws(() => writing("impossible-date", "", "2025-02-29"), /real date/);
  assert.throws(() => writing("Uppercase"), /slug:/);
  assert.throws(() => writing("articles"), /reserved for a writing section page/);
  assert.throws(() => writing("wrong-format", "", "2024-02-29", "blog"), /format:/);
  assert.throws(() => writing("bad-flag", "featured: maybe"), /featured:/);
  assert.throws(() => writing("bad-update", "updated: 2024-02-28"), /must not precede/);
  assert.throws(() => writing("bad-draft", "featured: true\ndraft: true"), /draft cannot be featured/);
  assert.throws(() => writing("bad-key", "feautured: true"), /Unrecognized key/);
  assert.throws(() => work("unsafe-link", "links: [{label: Website, href: 'javascript:example'}]"), /links.0.href/);
  assert.throws(() => parseEntry("work", "no-fields.md", "Body only"), /front matter/);
  assert.throws(() => parseEntry("writing", "other-name.md", `---
title: Example title
description: Example description
slug: example
published: 2024-02
format: essay
tags: [personal]
---
Example body.`), /match the .md filename/);
});

test("omits drafts, keeps featured metadata and sorts by publication date", () => {
  const published = assembleContent([
    writing("oldest", "featured: true", "2024-01"),
    writing("draft", "draft: true", "2024-04"),
    writing("newest", "", "2024-03"),
  ]);
  assert.deepEqual(published.writing.map(({ slug, featured }) => [slug, featured]), [
    ["newest", false], ["oldest", true],
  ]);
  assert.ok(!getSitePages(published).some((page) => page.path === "/writing/draft"));
  assert.equal(getSitePages(published).find((page) => page.path === "/writing/articles")?.noindex, false);
  assert.equal(getSitePages(published).find((page) => page.path === "/writing/notes")?.noindex, true);
  const writingPage = getSitePages(published).find((page) => page.path === "/writing/newest");
  assert.equal(writingPage?.type, "article");
  assert.equal(metadataTags(writingPage!).find(([, name]) => name === "og:url")?.[2],
    "https://achrafazzaoui.vercel.app/writing/newest");
});

test("checks related content across collections and generates one page per project slug", () => {
  assert.equal(
    assembleContent([writing("article", "related: [work/work-example]"), work("work-example")])
      .writing.length,
    1,
  );
  assert.throws(() => assembleContent([writing("orphan", "related: [work/missing]")]), /work\/missing is not published/);
  assert.throws(() => assembleContent([
    writing("article", "related: [work/draft-project]"), work("draft-project", "draft: true"),
  ]), /work\/draft-project is not published/);
  assert.throws(() => assembleContent([writing("self", "related: [writing/self]")]), /cannot link to itself/);
  assert.throws(() => assembleContent([work("dupe"), work("dupe")]), /Duplicate content route/);

  const published = assembleContent([work("signlingo")]);
  const signlingoPages = getSitePages(published).filter((page) => page.path === "/work/signlingo");
  assert.deepEqual(signlingoPages.map(({ title }) => title), ["Work example"]);
});

const resource = (slug: string, extra = "") => parseResource(`${slug}.md`, `---
title: Resource example
description: Example resource description
slug: ${slug}
${extra}
---
Example review.`);

test("parses resource front matter and omits drafts from published pages", () => {
  assert.throws(() => parseResource("missing.md", "Body only"), /front matter/);
  assert.throws(() => resource("Uppercase"), /slug:/);
  assert.throws(() => resource("bad-cover", "cover: example.png"), /cover:/);
  assert.throws(() => resource("unsafe-link", "href: 'javascript:example'"), /href:/);
  assert.throws(() => parseResource("other-name.md", `---
title: Example title
description: Example description
slug: example
---
Example review.`), /match the .md filename/);

  const published = assembleResources([
    resource("later-title", "tags: [systems]"),
    resource("draft-resource", "draft: true\ntags: [hidden]"),
    parseResource("alpha-resource.md", `---
title: Alpha resource
description: First alphabetically
slug: alpha-resource
tags: [pedagogy]
cover: /profile.png
href: https://example.com/alpha
---
Alpha review.`),
  ]);
  assert.deepEqual(published.map(({ slug }) => slug), ["alpha-resource", "later-title"]);
  const pages = getSitePages({ work: [], writing: [], resources: published });
  assert.equal(pages.find((page) => page.path === "/resources")?.title, "Resources");
  assert.ok(pages.some((page) => page.path === "/resources/alpha-resource"));
  assert.ok(!pages.some((page) => page.path === "/resources/draft-resource"));
  assert.equal(pages.find((page) => page.path === "/resources/alpha-resource")?.type, "article");
});
