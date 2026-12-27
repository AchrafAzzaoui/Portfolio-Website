import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import type { OutlineHeading } from "../../content/model";

export default function TableOfContents({ headings }: { headings: OutlineHeading[] }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();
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
        onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
            setOpen(false);
          }
        }}
      >
        {label}
      </Link>
    );
  }

  return (
    <div
      className="reading-toc"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        className="flex min-h-target w-full items-center justify-between gap-3 px-3 text-left text-sm font-semibold hover:bg-accent-wash"
        onClick={() => setOpen(!open)}
      >
        Contents
        <ChevronDown aria-hidden="true" size={16} className={open ? "rotate-180" : undefined} />
      </button>
      <nav id={panel} aria-label="On this page" hidden={!open} className="reading-toc-panel">
        <ol>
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
    </div>
  );
}
