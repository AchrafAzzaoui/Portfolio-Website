import { entryPath, resourcePath, writingSectionPath, type PublishedContent } from "../content/model.ts";
import { futureReadingBooks, libraryCopy } from "../data/books.ts";
import { resourcesCopy } from "../resources/archive.ts";
import { writingSections } from "../writing/archive.ts";

export const SITE_URL = "https://achrafazzaoui.vercel.app";

export interface PageMetadata {
  title: string;
  description: string;
  path?: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  noindex?: boolean;
}

export const notFoundMetadata: PageMetadata = {
  title: "Page not found",
  description: "This page does not exist on Achraf Azzaoui’s website.",
  noindex: true,
};

export const homeMetadata: PageMetadata = {
  title: "Achraf Azzaoui | Software Engineer",
  description: "Backend engineering, systems, and applied AI. Software engineering intern at AWS in Fall 2026 and LinkedIn in Summer 2026.",
  path: "/",
};

export function getSitePages(content: PublishedContent): PageMetadata[] {
  return [
    homeMetadata,
    { path: "/work", title: "Work", description: "Engineering projects by Achraf Azzaoui." },
    {
      path: "/writing",
      title: "Writing",
      description: "Articles, essays, and notes by Achraf Azzaoui.",
      noindex: content.writing.length === 0,
    },
    ...writingSections.map((section): PageMetadata => ({
      path: writingSectionPath(section.format),
      title: section.title,
      description: section.description,
      noindex: !content.writing.some((entry) => entry.format === section.format),
    })),
    { path: "/library", title: "Library", description: libraryCopy.library.description },
    {
      path: "/library/future-reading",
      title: "Future reading",
      description: libraryCopy.future.description,
      noindex: futureReadingBooks.length === 0,
    },
    { path: "/resources", title: resourcesCopy.title, description: resourcesCopy.description },
    { path: "/about", title: "About", description: "About Achraf Azzaoui: background, experience, and skills." },
    ...[...content.work, ...content.writing].map((entry): PageMetadata => ({
      path: entryPath(entry.collection, entry.slug),
      title: entry.title,
      description: entry.description,
      image: entry.hero,
      type: entry.collection === "writing" ? "article" : "website",
    })),
    ...content.resources.map((resource): PageMetadata => ({
      path: resourcePath(resource.slug),
      title: resource.title,
      description: resource.description,
      image: resource.cover ? { src: resource.cover, alt: resource.title } : undefined,
      type: "article",
    })),
  ];
}

export function canonicalPath(pathname: string) {
  return pathname.replace(/\/$/, "") || "/";
}

export function metadataTitle(page: PageMetadata) {
  return page.path === "/" ? page.title : `${page.title} | Achraf Azzaoui`;
}

export function metadataTags(page: PageMetadata) {
  const image = page.image ?? { src: "/profile.png", alt: "Achraf Azzaoui" };
  const url = page.path ? `${SITE_URL}${page.path}` : undefined;
  return [
    ["name", "description", page.description],
    ["name", "robots", page.noindex ? "noindex, follow" : undefined],
    ["property", "og:title", metadataTitle(page)],
    ["property", "og:description", page.description],
    ["property", "og:type", page.type ?? "website"],
    ["property", "og:url", url],
    ["property", "og:image", `${SITE_URL}${image.src}`],
    ["property", "og:image:alt", image.alt],
    ["name", "twitter:card", page.image ? "summary_large_image" : "summary"],
  ] as const;
}
