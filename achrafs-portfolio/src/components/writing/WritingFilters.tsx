import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { filterTriggerLabel } from "../../writing/archive";

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export default function WritingFilters({
  label,
  emptyLabel,
  pluralNoun,
  options,
  selected,
  onChange,
}: {
  label: string;
  emptyLabel: string;
  pluralNoun: string;
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const triggerLabel = filterTriggerLabel(
    selected,
    emptyLabel,
    pluralNoun,
    (value) => options.find((option) => option.value === value)?.label ?? value,
  );

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const items = Array.from(root.current?.querySelectorAll<HTMLButtonElement>("[role=option]:not([aria-disabled=true])") ?? []);
      if (items.length === 0) return;
      const index = items.findIndex((item) => item === document.activeElement);
      const next = event.key === "ArrowDown"
        ? items[(index + 1) % items.length]
        : items[(index <= 0 ? items.length : index) - 1];
      event.preventDefault();
      next.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggle(value: string) {
    if (value === "") {
      onChange([]);
      return;
    }
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  }

  return (
    <div ref={root} className="relative min-w-0 flex-1 sm:flex-none">
      <button
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex min-h-target w-full min-w-[11.5rem] items-center justify-between gap-3 rounded-md border px-3 text-left text-sm sm:w-auto ${
          selected.length > 0 ? "border-accent bg-accent-wash text-fg" : "border-control bg-page text-fg"
        }`}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="truncate">{triggerLabel}</span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 text-fg-secondary transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          id={panelId}
          role="listbox"
          aria-label={label}
          aria-multiselectable="true"
          className="absolute left-0 z-30 mt-2 max-h-80 w-full min-w-[14rem] overflow-y-auto rounded-md border border-line bg-surface p-2 shadow-md sm:w-64"
        >
          <button
            type="button"
            role="option"
            aria-selected={selected.length === 0}
            className="mb-1 flex min-h-target w-full items-center border-b border-line px-2 text-left text-sm text-fg-secondary hover:bg-accent-wash hover:text-fg"
            onClick={() => toggle("")}
          >
            {emptyLabel}
          </button>
          {options.map((option) => {
            const checked = selected.includes(option.value);
            const disabled = option.count === 0 && !checked;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={checked}
                aria-disabled={disabled}
                disabled={disabled}
                className="flex min-h-target w-full items-center gap-3 rounded-sm px-2 text-left text-sm hover:bg-accent-wash disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
                onClick={() => toggle(option.value)}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-4 shrink-0 place-items-center rounded-[3px] border ${
                    checked ? "border-accent bg-accent text-on-accent" : "border-control bg-page"
                  }`}
                >
                  {checked && <Check className="size-3" />}
                </span>
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
                <span className="tabular-nums text-fg-secondary">{option.count}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
