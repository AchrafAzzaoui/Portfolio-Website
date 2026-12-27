import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { writingSections } from "../../writing/archive";

const items = [
  { to: "/writing", label: "All writing" },
  ...writingSections.map((section) => ({ to: `/writing/${section.slug}`, label: section.title })),
];

function writingPath(pathname: string) {
  return pathname === "/writing" || pathname.startsWith("/writing/");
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
        ? "ml-4 flex flex-col gap-1 text-base"
        : "absolute left-0 z-30 mt-1 min-w-40 rounded-lg border border-line bg-page p-1 shadow-lg"}
    >
      {items.map(({ to, label }) => (
        <li key={to} role={inline ? undefined : "none"}>
          <NavLink
            to={to}
            role={inline ? undefined : "menuitem"}
            end
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className={inline
              ? `${linkStyle} aria-[current=page]:text-accent aria-[current=page]:underline underline-offset-4`
              : "flex min-h-target w-full items-center rounded-md px-3 text-left text-sm hover:bg-accent-wash aria-[current=page]:font-semibold aria-[current=page]:text-accent"}
          >
            {label}
          </NavLink>
        </li>
      ))}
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
