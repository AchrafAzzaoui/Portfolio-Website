import { displayWritingLabel } from "../../writing/archive";

export default function WritingTopics({
  subjects,
  selected,
  onChange,
  label = "Topics",
}: {
  subjects: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  label?: string;
}) {
  function toggle(value: string) {
    if (value === "") {
      onChange([]);
      return;
    }
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  }

  const topics = [{ value: "", label: "All" }, ...subjects.map((subject) => ({
    value: subject,
    label: displayWritingLabel(subject),
  }))];

  return (
    <div role="group" aria-label={label} className="flex min-w-0 flex-wrap items-center gap-1">
      {topics.map(({ value, label }) => {
        const pressed = value === "" ? selected.length === 0 : selected.includes(value);
        return (
          <button
            key={value || "all"}
            type="button"
            aria-pressed={pressed}
            className={`inline-flex min-h-target items-center rounded-full px-3 text-sm transition-colors hover:bg-accent-wash focus-visible:bg-accent-wash ${
              pressed ? "bg-accent-wash text-fg" : "bg-transparent text-fg-secondary hover:text-fg"
            }`}
            onClick={() => toggle(value)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
