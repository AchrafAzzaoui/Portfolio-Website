import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { build } from "vite";

test("the production build emits public Markdown routes and never ships drafts", async () => {
  const project = fileURLToPath(new URL("../", import.meta.url));
  const fixture = mkdtempSync(join(tmpdir(), "portfolio-content-test-"));
  const writing = join(fixture, "content", "writing");
  const dist = join(fixture, "dist");
  try {
    for (const dir of ["public", "src", "node_modules"]) symlinkSync(join(project, dir), join(fixture, dir), "dir");
    copyFileSync(join(project, "index.html"), join(fixture, "index.html"));
    mkdirSync(writing, { recursive: true });
    mkdirSync(join(fixture, "content", "resources"), { recursive: true });
    symlinkSync(join(project, "content", "work"), join(fixture, "content", "work"), "dir");
    writeFileSync(join(writing, "published-example.md"), `---
title: 'Public & "quoted"'
description: 'An example with <markup>'
slug: published-example
published: 2024-06
format: note
tags: [engineering]
related: [work/signlingo]
hero: {src: /profile.png, alt: 'Author portrait'}
featured: true
---
## Demo heading

A published note.`);
    writeFileSync(join(writing, "unpublished-example.md"), `---
title: Draft marker AA4720
description: Must never appear in a production build
slug: unpublished-example
published: 2024-06
format: article
tags: [engineering]
draft: true
---
Unpublished content marker PT4017.`);
    await build({
      configFile: join(project, "vite.config.ts"),
      root: fixture,
      logLevel: "silent",
    });

    const html = readFileSync(join(dist, "writing/published-example.html"), "utf8");
    assert.match(html, /<title>Public &amp; &quot;quoted&quot; \| Achraf Azzaoui<\/title>/);
    assert.match(html, /content="An example with &lt;markup&gt;"/);
    assert.match(html, /property="og:type" content="article"/);
    assert.match(html, /property="og:image:alt" content="Author portrait"/);
    const emsHtml = readFileSync(join(dist, "work/rice-ems-scheduling-optimizer.html"), "utf8");
    assert.match(emsHtml, /property="og:image" content="https:\/\/achrafazzaoui\.vercel\.app\/rice-ems-calendar\.png"/);
    assert.equal(readdirSync(join(dist, "work")).length, 5);
    assert.doesNotMatch(readdirSync(join(dist, "assets")).join("\n"), /REMS/);
    assert.deepEqual(readdirSync(join(dist, "writing")).sort(), [
      "articles.html", "essays.html", "notes.html", "published-example.html",
    ]);
    assert.match(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/writing\/published-example<\/loc>/);
    assert.match(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/writing\/notes<\/loc>/);
    assert.match(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/library<\/loc>/);
    assert.match(readFileSync(join(dist, "resources.html"), "utf8"), /<title>Resources \| Achraf Azzaoui<\/title>/);
    assert.match(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/resources<\/loc>/);
    assert.doesNotMatch(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/library\/future-reading<\/loc>/);
    assert.doesNotMatch(readFileSync(join(dist, "sitemap.xml"), "utf8"), /\/writing\/articles<\/loc>/);
    assert.doesNotMatch(readFileSync(join(dist, "sitemap.xml"), "utf8"), /unpublished-example/);

    const scripts = readdirSync(join(dist, "assets")).filter((file) => file.endsWith(".js"))
      .map((file) => readFileSync(join(dist, "assets", file), "utf8")).join("\n");
    assert.match(scripts, /published-example/);
    assert.doesNotMatch(scripts, /unpublished-example|AA4720|PT4017/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});
