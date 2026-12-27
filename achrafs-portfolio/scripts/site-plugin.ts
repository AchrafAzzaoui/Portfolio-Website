import { readFileSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import type { Plugin } from "vite";
import { loadContent } from "./content.ts";
import {
  getSitePages, metadataTags, metadataTitle, notFoundMetadata, SITE_URL, type PageMetadata,
} from "../src/routes/metadata.ts";
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from "../src/data/resume.ts";

function handleResumeRequest(
  req: { method?: string; url?: string },
  res: {
    writeHead: (status: number, headers: Record<string, string>) => { end: () => void };
    setHeader: (name: string, value: string) => void;
  },
  next: () => void,
) {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const [path, query] = (req.url ?? "/").split(/\?(.*)/s);
  const search = query ? `?${query}` : "";
  if (path === "/resume" || path === "/resume/" || path === "/resume.html") {
    res.writeHead(308, { Location: `${RESUME_PDF_PATH}${search}` }).end();
    return;
  }
  if (path === RESUME_PDF_PATH) {
    res.setHeader("Content-Disposition", `inline; filename="${RESUME_DOWNLOAD_NAME}"`);
  }
  next();
}

const moduleId = "virtual:portfolio-content";
const resolvedId = `\0${moduleId}`;
const marker = "<!-- portfolio:metadata -->";
const escape = (value: string) => value.replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

function renderHead(page: PageMetadata) {
  return [
    `<title>${escape(metadataTitle(page))}</title>`,
    ...(page.path ? [`<link rel="canonical" href="${escape(`${SITE_URL}${page.path}`)}">`] : []),
    ...metadataTags(page).flatMap(([attribute, name, value]) => value === undefined
      ? [] : [`<meta ${attribute}="${name}" content="${escape(value)}">`]),
  ].join("\n    ");
}

export function portfolioSite(extraContentDirectories: string[] = []): Plugin {
  const contentDirectories = ["content", ...extraContentDirectories];
  let root: string;

  return {
    name: "portfolio-site",
    config(_, { isPreview }) {
      if (isPreview) return { appType: "mpa" };
    },
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const { files, published } = loadContent(root, contentDirectories);
      files.forEach((file) => this.addWatchFile(file));
      return `export const publishedContent = ${JSON.stringify(published)};`;
    },
    configureServer(server) {
      server.middlewares.use(handleResumeRequest);
      const contentRoots = contentDirectories.map((directory) => join(root, directory) + sep);
      server.watcher.on("all", (event, file) => {
        if (!["add", "change", "unlink"].includes(event) || !contentRoots.some((directory) => file.startsWith(directory)) ||
            !/\.mdx?$/i.test(file)) return;
        const content = server.moduleGraph.getModuleById(resolvedId);
        if (content) server.moduleGraph.invalidateModule(content);
        server.ws.send({ type: "full-reload" });
      });
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const template = bundle["index.html"];
        if (template?.type !== "asset" || typeof template.source !== "string" || !template.source.includes(marker)) {
          this.error("Cannot find the static HTML metadata placeholder.");
        }
        const html = template.source;
        const pages = getSitePages(loadContent(root, contentDirectories).published);
        for (const page of [...pages, notFoundMetadata]) {
          const source = html.replace(marker, () => renderHead(page));
          if (page.path === "/") template.source = source;
          else this.emitFile({ type: "asset", fileName: page.path ? `${page.path.slice(1)}.html` : "404.html", source });
        }
        const urls = pages.filter((page) => page.path && !page.noindex)
          .map(({ path }) => `  <url><loc>${escape(`${SITE_URL}${path}`)}</loc></url>`);
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
        });
      },
    },
    configurePreviewServer(server) {
      const dist = resolve(root, server.config.build.outDir);
      // Mirror Vercel clean URLs and the custom 404 without a production catch-all rewrite.
      server.middlewares.use(handleResumeRequest);
      server.middlewares.use((req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const [path, query] = (req.url ?? "/").split(/\?(.*)/s);
        if (!path || path === "/" || path === "/api" || path.startsWith("/api/")) return next();
        const clean = path.replace(/\/$/, "").replace(/\.html$/, "");
        const search = query ? `?${query}` : "";
        if (clean === "/index" && path.endsWith(".html")) {
          res.writeHead(308, { Location: `/${search}` }).end();
          return;
        }
        if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(clean) && clean !== "/404" && clean !== "/index" &&
            statSync(join(dist, `${clean}.html`), { throwIfNoEntry: false })?.isFile()) {
          if (clean !== path) {
            res.writeHead(308, { Location: clean + search }).end();
            return;
          }
          req.url = `${clean}.html${search}`;
          return next();
        }
        if (!req.headers.accept?.includes("text/html") && path.split("/").at(-1)?.includes(".")) return next();
        // Let Vite serve real public files (including ones without an extension).
        if (/^\/[\w./-]+$/.test(path) && !path.includes("..") &&
            path !== "/404.html" && statSync(join(dist, path), { throwIfNoEntry: false })?.isFile()) return next();
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
          .end(req.method === "HEAD" ? undefined : readFileSync(join(dist, "404.html")));
      });
    },
  };
}
