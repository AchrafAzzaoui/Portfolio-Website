import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import {
  formatMenuLabel,
  type WritingFormat,
  type WritingFormatFilter,
} from "../../writing/archive";

type Props = {
  value: WritingFormatFilter;
  formats: WritingFormat[];
  onChange: (format: WritingFormatFilter) => void;
};

export default function FormatMenu({ value, formats, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const options: WritingFormatFilter[] = ["all", ...formats];

  useEffect(() => {
    if (!open) return;
    const selected = root.current?.querySelector<HTMLButtonElement>("[aria-checked='true']");
    (selected ?? root.current?.querySelector<HTMLButtonElement>("[role='menuitemradio']"))?.focus();
    const close = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  function move(delta: number) {
    const items = [...(root.current?.querySelectorAll<HTMLButtonElement>("[role='menuitemradio']") ?? [])];
    const index = items.findIndex((item) => item === document.activeElement);
    const next = items[(index + delta + items.length) % items.length];
    next?.focus();
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          move(1);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          move(-1);
        } else if (event.key === "Home") {
          event.preventDefault();
          root.current?.querySelector<HTMLButtonElement>("[role='menuitemradio']")?.focus();
        } else if (event.key === "End") {
          event.preventDefault();
          const items = root.current?.querySelectorAll<HTMLButtonElement>("[role='menuitemradio']");
          items?.[items.length - 1]?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="inline-flex min-h-target items-center gap-1.5 rounded-full border border-control px-3 text-sm font-medium hover:bg-accent-wash"
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        {formatMenuLabel(value)}
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label="Formats"
          className="absolute left-0 z-30 mt-1 min-w-40 rounded-lg border border-line bg-page p-1 shadow-lg md:left-auto md:right-0"
        >
          {options.map((option) => (
            <li key={option} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={value === option}
                className="flex min-h-target w-full items-center rounded-md px-3 text-left text-sm hover:bg-accent-wash aria-checked:font-semibold aria-checked:text-accent"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                  trigger.current?.focus();
                }}
              >
                {formatMenuLabel(option)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
