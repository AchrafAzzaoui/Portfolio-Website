# Achraf's portfolio frontend

Use Node.js 22+ from this directory:

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

## Routes

Set the Vercel root to `achrafs-portfolio`, the framework to Vite, and the
output to `dist`. `vercel.json` uses clean URLs. The build writes a page for
each route, plus `sitemap.xml` and `404.html`. Do not add a catch-all rewrite
to `index.html`.

`/resume.pdf` is the résumé PDF, and `/resume` redirects there. Writing is in the
nav, with a menu for the full collection, articles, essays, notes, the library,
and resources. The writing gallery shows topic filters and a list or grid layout.
The first published article is Bridging the Gap: Bits, Bytes, and Everything
Nice. Empty writing pages say that nothing is published yet. Home is a compact
scan of intro, selected work, recent experience, writing, and contact. About has
the longer narrative, full timeline, and condensed skills. `/#experience` and
`/#contact` still land on the homepage.

## Markdown content

Put Markdown in `content/work/<slug>.md`, `content/writing/<slug>.md`, or
`content/resources/<slug>.md`. Each file needs YAML front matter and a body.
Start body headings at `##`. Heading links use `#section-<heading-slug>`.

Work and writing require `title`, `description`, `slug`, `published`, `format`,
and `tags`. Dates are `YYYY-MM` or `YYYY-MM-DD`. Optional `updated` cannot be
earlier than `published`.

- Work uses `format: overview` or `format: case-study`, plus `role`, `stack`,
  and `outcome`. Optional `links` are `{label, href}` pairs. Dates mark when
  projects first appeared on the portfolio. Work lists featured projects first.
- Writing uses `format: article`, `format: essay`, or `format: note`.
  Published pieces are listed newest first. A card cover appears only when
  `hero` is set. Do not use `articles`, `essays`, or `notes` as a writing slug.
  Put article images in `public/` and reference them with a root-relative path,
  such as `/writing-figures/bridging-the-gap/bytes-of-42.png`.
  Books live in `src/data/books.ts`. Read and recommended books appear on `/library`. Planned books go in `futureReadingBooks` and appear on `/library/future-reading`. Optional `cover` is a root-relative image path, such as `/library/tyranny-of-merit.png`. The title is shown below the card, not on the cover.
- Resources use `title`, `description`, and `slug`. Optional `tags` become the
  `/resources` filters. Optional `cover` is a root-relative image path, such as
  `/resources/example.png`. Optional `href` is the resource URL. The Markdown
  body is the review. Published resources appear on `/resources`.
- Optional `hero` is `{src, alt, caption?}`. `src` is a root-relative image path.
- `draft` and `featured` default to `false`. Drafts are not published.
- Optional `related` uses values like `work/signlingo`.

The build fails if a file is invalid.

Work and Writing share a detail layout. An outline appears at 400 words of prose
and two `##` headings. It also lists `###` subheadings, but never appears on
project overviews.

Use fenced code blocks and `[^label]` footnotes. For a figure caption, put
`![Alt text](/example.png "Caption")` in its own paragraph.

To change the typeface, update the font import and `--font-site` in
[`src/styles/tokens.css`](src/styles/tokens.css).
