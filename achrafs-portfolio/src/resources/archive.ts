import type { ResourceEntry } from "../content/model";

export const resourcesCopy = {
  title: "Resources",
  description: "Edtech resources for learning, with notes on each.",
  empty: "No resources have been added yet.",
} as const;

const tagPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function tagsInUse(entries: ResourceEntry[]) {
  return [...new Set(entries.flatMap((entry) => entry.tags))].sort();
}

export function parseResourceSearch(params: URLSearchParams) {
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const raw of params.getAll("tag")) {
    for (const part of raw.split(",")) {
      const value = part.trim();
      if (!value || value === "all" || !tagPattern.test(value) || seen.has(value)) continue;
      seen.add(value);
      tags.push(value);
    }
  }
  return tags.sort();
}

export function resourceSearchParams(tags: string[]) {
  const params = new URLSearchParams();
  if (tags.length > 0) params.set("tag", [...tags].sort().join(","));
  return params;
}

export function filterResources(entries: ResourceEntry[], tags: string[]) {
  if (tags.length === 0) return entries;
  return entries.filter((entry) => tags.some((tag) => entry.tags.includes(tag)));
}
