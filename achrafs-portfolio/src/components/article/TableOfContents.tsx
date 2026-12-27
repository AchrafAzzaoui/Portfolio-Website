import { Link, useLocation } from "react-router";
import type { OutlineHeading } from "../../content/model";

export default function TableOfContents({ headings }: { headings: OutlineHeading[] }) {
  const { hash, search } = useLocation();
  const sections: { heading: OutlineHeading; subsections: OutlineHeading[] }[] = [];
  for (const heading of headings) {
    if (heading.level === 2) sections.push({ heading, subsections: [] });
    else sections[sections.length - 1]?.subsections.push(heading);
  }

  function sectionLink({ id, label }: OutlineHeading) {
    const fragment = `#${encodeURIComponent(id)}`;
    return (
      <Link
        to={{ search, hash: fragment }}
        aria-current={hash === fragment || hash === `#${id}` ? "location" : undefined}
        className="flex min-h-target items-center rounded px-2 py-1 text-sm hover:bg-accent-wash aria-[current=location]:font-semibold aria-[current=location]:text-accent"
      >
        {label}
      </Link>
    );
  }

  return (
    <nav className="reading-toc" aria-label="On this page">
      <p className="px-2 text-sm font-semibold">Contents</p>
      <ol className="mt-1">
        {sections.map(({ heading, subsections }) => (
          <li key={heading.id}>
            {sectionLink(heading)}
            {subsections.length > 0 && (
              <ol className="pl-4">
                {subsections.map((subsection) => <li key={subsection.id}>{sectionLink(subsection)}</li>)}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
