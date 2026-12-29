import {
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  Library,
  NotebookPen,
  Sprout,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { writingMenu } from "../../writing/archive";

const icons = {
  library: Library,
  article: FileText,
  essay: Sprout,
  note: NotebookPen,
  book: BookOpen,
  resource: GraduationCap,
} as const;

function writingPath(pathname: string) {
  return pathname === "/writing" || pathname.startsWith("/writing/")
    || pathname === "/library" || pathname.startsWith("/library/")
    || pathname === "/resources" || pathname.startsWith("/resources/");
}

export default function WritingNav({
  onNavigate,
  inline = false,
}: {
  onNavigate?: () => void;
  inline?: boolean;
}) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const current = writingPath(pathname);
  const linkStyle = "inline-flex min-h-target items-center font-medium hover:text-accent";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open || inline) return;
    const close = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open, inline]);

  const links = (
    <ul
      id={menuId}
      role={inline ? undefined : "menu"}
      aria-label="Writing"
      className={inline
        ? "mt-2 grid gap-1"
        : "fixed left-1/2 top-[4.25rem] z-30 grid w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 grid-cols-1 gap-1 rounded-xl border border-line bg-page p-2 shadow-lg sm:grid-cols-2"}
    >
      {writingMenu.map(({ to, title, description, icon }) => {
        const Icon = icons[icon];
        return (
          <li key={to} role={inline ? undefined : "none"}>
            <NavLink
              to={to}
              role={inline ? undefined : "menuitem"}
              aria-label={title}
              end
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className={inline
                ? "flex min-h-target items-start gap-3 rounded-lg px-2 py-2 hover:bg-accent-wash aria-[current=page]:bg-accent-wash aria-[current=page]:text-accent"
                : "flex min-h-target items-start gap-3 rounded-lg px-3 py-3 hover:bg-accent-wash aria-[current=page]:bg-accent-wash"}
            >
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm font-normal leading-snug text-fg-secondary">{description}</span>
              </span>
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  if (inline) {
    return (
      <div>
        <p className={`${linkStyle} ${current ? "text-accent underline underline-offset-4" : ""}`}>Writing</p>
        {links}
      </div>
    );
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-current={current ? "page" : undefined}
        className={`${linkStyle} gap-1 ${current ? "text-accent underline underline-offset-4" : ""}`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        Writing
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      {open && links}
    </div>
  );
}
