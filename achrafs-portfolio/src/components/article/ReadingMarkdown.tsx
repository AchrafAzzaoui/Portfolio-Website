import type { Element, Root } from "hast";
import Markdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Link, useLocation } from "react-router";
import { sectionSlugOptions } from "../../content/model";
import { githubTabProps } from "../../utils/githubLink";

// A standalone Markdown image can use its optional title as a visible caption.
// Inline images remain inline; raw HTML isn't needed for either case.
function rehypeFigures() {
  function visit(parent: Root | Element) {
    for (const child of parent.children) {
      if (child.type !== "element") continue;
      const [image] = child.children;
      if (child.tagName === "p" && child.children.length === 1 && image.type === "element" && image.tagName === "img") {
        child.tagName = "figure";
        const caption = image.properties.title;
        if (typeof caption === "string" && caption.trim()) {
          delete image.properties.title;
          child.children.push({
            type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }],
          });
        }
      } else {
        visit(child);
      }
    }
  }
  return visit;
}

export default function ReadingMarkdown({ body }: { body: string }) {
  const { search } = useLocation();

  return (
    <div className="markdown-body text-prose">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeSlug, sectionSlugOptions], rehypeFigures]}
        components={{
          a: ({ href, children, ...attributes }) => {
            delete attributes.node;
            if (href?.startsWith("#") || (href?.startsWith("/") && !href.startsWith("//"))) {
              return (
                <Link
                  {...attributes}
                  to={href.startsWith("#") ? { search, hash: href } : href}
                  className="inline-link"
                >
                  {children}
                </Link>
              );
            }
            return <a {...attributes} href={href} className="inline-link" {...githubTabProps(href)}>{children}</a>;
          },
          pre: ({ children }) => (
            <pre tabIndex={0} role="region" aria-label="Code block">{children}</pre>
          ),
          table: ({ children }) => (
            <div className="reading-table" tabIndex={0} role="region" aria-label="Data table">
              <table>{children}</table>
            </div>
          ),
          img: ({ src, alt, title }) => <img src={src} alt={alt ?? ""} title={title} loading="lazy" decoding="async" />,
        }}
      >{body}</Markdown>
    </div>
  );
}
