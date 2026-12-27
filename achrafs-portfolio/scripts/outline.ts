import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { sectionSlugOptions, type OutlineHeading } from "../src/content/model.ts";

const markdown = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSlug, sectionSlugOptions);

export function readingOutline(body: string): OutlineHeading[] {
  const tree = markdown.runSync(markdown.parse(body));
  const outline: OutlineHeading[] = [];
  let sections = 0;
  let words = 0;

  for (const node of tree.children) {
    if (node.type !== "element") continue;
    if (["p", "blockquote", "ul", "ol"].includes(node.tagName)) {
      words += toString(node).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
    }

    const level = node.tagName === "h2" ? 2 : node.tagName === "h3" ? 3 : undefined;
    const id = node.properties.id;
    if (!level || typeof id !== "string" || (level === 3 && !sections)) continue;
    const label = toString(node).trim();
    if (!label) continue;
    if (level === 2) sections++;
    outline.push({ id, label, level });
  }

  return words >= 400 && sections >= 2 ? outline : [];
}
