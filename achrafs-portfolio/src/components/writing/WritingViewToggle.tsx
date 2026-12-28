import { LayoutGrid, List } from "lucide-react";
import type { WritingView } from "../../writing/archive";

export default function WritingViewToggle({
  view,
  onChange,
}: {
  view: WritingView;
  onChange: (view: WritingView) => void;
}) {
  return (
    <div role="group" aria-label="Layout" className="flex items-center gap-1">
      <button
        type="button"
        aria-label="List view"
        aria-pressed={view === "list"}
        className={`grid size-target place-items-center rounded-full transition-colors hover:bg-accent-wash ${
          view === "list" ? "bg-accent-wash text-fg" : "text-fg-secondary hover:text-fg"
        }`}
        onClick={() => onChange("list")}
      >
        <List aria-hidden="true" className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Grid view"
        aria-pressed={view === "grid"}
        className={`grid size-target place-items-center rounded-full transition-colors hover:bg-accent-wash ${
          view === "grid" ? "bg-accent-wash text-fg" : "text-fg-secondary hover:text-fg"
        }`}
        onClick={() => onChange("grid")}
      >
        <LayoutGrid aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
