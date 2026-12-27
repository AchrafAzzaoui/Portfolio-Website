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

`/resume` is a printable web résumé. `/writing` is reachable, but it stays out
of the nav until the archive is ready. Old homepage fragments such as
`/#about` still work.

## Markdown content

Put Markdown in `content/work/<slug>.md` or `content/writing/<slug>.md`.
Each file needs YAML front matter and a body. Start body headings at `##`.
Heading links use `#section-<heading-slug>`.

Required fields: `title`, `description`, `slug`, `published`, `format`, `tags`.
Dates are `YYYY-MM` or `YYYY-MM-DD`. Optional `updated` cannot be earlier than
`published`.

- Work uses `format: overview` or `format: case-study`, plus `role`, `stack`,
  and `outcome`. Optional `links` are `{label, href}` pairs.
- Writing uses `format: article`, `format: essay`, or `format: note`.
- Optional `hero` is `{src, alt}`.
- `draft` and `featured` default to `false`. Drafts are not published.
- Optional `related` uses values like `work/signlingo`.

The build fails if a file is invalid.

To change the typeface, update the font import and `--font-site` in
[`src/styles/tokens.css`](src/styles/tokens.css).
