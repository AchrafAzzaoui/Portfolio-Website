import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import type { OutlineHeading } from "../../content/model";

const desktopQuery = "(min-width: 1200px)";

function headingIdFromHash(hash: string) {
  if (!hash.startsWith("#")) return "";
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

function currentHeadingId(headings: OutlineHeading[]) {
  const offset = 120;
  let current = headings[0]?.id ?? "";
  for (const heading of headings) {
    const element = document.getElementById(heading.id);
    if (!element) continue;
    if (element.getBoundingClientRect().top <= offset) current = heading.id;
    else break;
  }
  return current;
}

export default function TableOfContents({ headings }: { headings: OutlineHeading[] }) {
  const { hash, search } = useLocation();
  const root = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches);
  const [activeId, setActiveId] = useState(() => headingIdFromHash(hash) || headings[0]?.id || "");
  const expanded = pinned || hovered || focused;

  const sections: { heading: OutlineHeading; subsections: OutlineHeading[] }[] = [];
  for (const heading of headings) {
    if (heading.level === 2) sections.push({ heading, subsections: [] });
    else sections[sections.length - 1]?.subsections.push(heading);
  }

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const fromHash = headingIdFromHash(hash);
    if (fromHash && headings.some((heading) => heading.id === fromHash)) {
      setActiveId(fromHash);
    } else {
      setActiveId(currentHeadingId(headings));
    }
    const update = () => setActiveId(currentHeadingId(headings));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hash, headings]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPinned(false);
      setHovered(false);
      setFocused(false);
      if (root.current?.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (desktop || pinned) return;
      if (!root.current?.contains(event.target as Node)) {
        setPinned(false);
        setHovered(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [desktop, expanded, pinned]);

  function sectionLink({ id, label, level }: OutlineHeading) {
    const fragment = `#${encodeURIComponent(id)}`;
    const current = activeId === id;
    return (
      <Link
        to={{ search, hash: fragment }}
        aria-current={current ? "location" : undefined}
        aria-label={label}
        className={`reading-toc-link${level === 3 ? " reading-toc-link--sub" : ""}${current ? " is-current" : ""}`}
        onClick={() => {
          if (!desktop) {
            setPinned(false);
            setHovered(false);
            setFocused(false);
          }
        }}
      >
        <span aria-hidden="true" className={`reading-toc-stroke${level === 3 ? " reading-toc-stroke--sub" : ""}`} />
        <span className="reading-toc-label">{label}</span>
      </Link>
    );
  }

  return (
    <nav
      ref={root}
      className={`reading-toc${expanded ? " is-expanded" : ""}${pinned ? " is-pinned" : ""}`}
      aria-label="On this page"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={(event) => {
        if (!desktop) return;
        if ((event.target as HTMLElement).closest("a, button")) return;
        setPinned((current) => !current);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="reading-toc-sizer" aria-hidden="true">
        {headings.map((heading) => (
          <span
            key={heading.id}
            className={`reading-toc-stroke${heading.level === 3 ? " reading-toc-stroke--sub" : ""}`}
          />
        ))}
      </div>
      <button
        type="button"
        className="reading-toc-toggle"
        aria-expanded={expanded}
        aria-label={pinned ? "Collapse outline" : "Expand outline"}
        onClick={() => {
          setPinned((current) => {
            const next = !current;
            if (!next) {
              setHovered(false);
              setFocused(false);
            }
            return next;
          });
        }}
      >
        <span className="reading-toc-toggle-label">Outline</span>
      </button>
      <div className="reading-toc-panel">
        <ol>
          {sections.map(({ heading, subsections }) => (
            <li key={heading.id}>
              {sectionLink(heading)}
              {subsections.length > 0 && (
                <ol className="reading-toc-subsections">
                  {subsections.map((subsection) => <li key={subsection.id}>{sectionLink(subsection)}</li>)}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
