import { publishedContent } from "virtual:portfolio-content";
import type { Collection } from "./model";

export const workEntries = publishedContent.work;
export const writingEntries = publishedContent.writing;
export const resourceEntries = publishedContent.resources;
export const featuredWork = workEntries.filter((entry) => entry.featured);
export const featuredWriting = writingEntries.filter((entry) => entry.featured);
export const archiveWork = [...featuredWork, ...workEntries.filter((entry) => !entry.featured)];

export function getRelatedEntry(reference: string) {
  const [collection, slug] = reference.split("/") as [Collection, string];
  return publishedContent[collection].find((entry) => entry.slug === slug);
}
