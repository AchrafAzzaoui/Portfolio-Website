import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import FormatMenu from "../components/writing/FormatMenu";
import { writingEntries } from "../content";
import { entryPath, formatContentDate, type WritingEntry, type WritingSectionSlug } from "../content/model";
import {
  archiveSearchParams,
  displayWritingLabel,
  filterAndSortWriting,
  formatsInUse,
  parseArchiveSearch,
  subjectsInUse,
  writingSectionBySlug,
  type WritingArchiveQuery,
  type WritingView,
} from "../writing/archive";

function WritingMeta({ entry }: { entry: WritingEntry }) {
  return (
    <p className="text-sm text-fg-secondary">
      {displayWritingLabel(entry.format)}
      {entry.tags.length > 0 && ` / ${entry.tags.map(displayWritingLabel).join(" / ")}`}
    </p>
  );
}

function WritingListItem({ entry }: { entry: WritingEntry }) {
  const titleId = `writing-${entry.slug}`;
  return (
    <article>
      <Link
        to={entryPath("writing", entry.slug)}
        aria-labelledby={titleId}
        className="group grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
      >
        <div className="min-w-0">
          <div className="flex items-start gap-2">
            <h2 id={titleId} className="text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
              {entry.title}
            </h2>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
          </div>
          <WritingMeta entry={entry} />
        </div>
        <time className="text-sm text-fg-secondary" dateTime={entry.published}>{formatContentDate(entry.published)}</time>
      </Link>
    </article>
  );
}

function WritingGridItem({ entry }: { entry: WritingEntry }) {
  const titleId = `writing-${entry.slug}`;
  return (
    <article>
      <Link to={entryPath("writing", entry.slug)} aria-labelledby={titleId} className="group block">
        {entry.hero && (
          <img
            className="mb-3 aspect-[3/2] w-full rounded-sm border border-line bg-surface object-cover"
            src={entry.hero.src}
            alt={entry.hero.alt}
            loading="lazy"
          />
        )}
        <WritingMeta entry={entry} />
        <div className="mt-1 flex items-start gap-2">
          <h2 id={titleId} className="text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
            {entry.title}
          </h2>
          <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
        </div>
        <time className="mt-2 block text-sm text-fg-secondary" dateTime={entry.published}>{formatContentDate(entry.published)}</time>
      </Link>
    </article>
  );
}

function ViewToggle({ view, onChange }: { view: WritingView; onChange: (view: WritingView) => void }) {
  const button = "grid size-target place-items-center rounded-md border hover:bg-accent-wash";
  return (
    <div role="group" aria-label="Writing layout" className="flex items-center gap-1">
      <button
        type="button"
        aria-pressed={view === "list"}
        aria-label="List view"
        className={`${button} ${view === "list" ? "border-fg" : "border-transparent"}`}
        onClick={() => onChange("list")}
      >
        <List aria-hidden="true" className="size-4" />
      </button>
      <button
        type="button"
        aria-pressed={view === "grid"}
        aria-label="Grid view"
        className={`${button} ${view === "grid" ? "border-fg" : "border-transparent"}`}
        onClick={() => onChange("grid")}
      >
        <LayoutGrid aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export default function Writing({ section }: { section?: WritingSectionSlug }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const currentSection = section ? writingSectionBySlug(section) : undefined;
  const sectionEntries = currentSection
    ? writingEntries.filter((entry) => entry.format === currentSection.format)
    : writingEntries;
  const parsed = parseArchiveSearch(new URLSearchParams(search));
  const query = { ...parsed, format: currentSection?.format ?? parsed.format };
  const subjects = subjectsInUse(sectionEntries);
  const formats = formatsInUse(writingEntries);
  const visible = filterAndSortWriting(sectionEntries, query);
  const hasWriting = sectionEntries.length > 0;
  const emptyMessage = currentSection?.empty ?? "No writing has been published yet.";

  function update(next: Partial<WritingArchiveQuery>) {
    const current = parseArchiveSearch(new URLSearchParams(window.location.search));
    const nextQuery = { ...current, ...next, format: currentSection?.format ?? next.format ?? current.format };
    const nextSearch = archiveSearchParams({
      ...nextQuery,
      format: currentSection ? "all" : nextQuery.format,
    }).toString();
    navigate({ pathname, search: nextSearch ? `?${nextSearch}` : "" }, { replace: true });
  }

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-7 pt-10 md:pb-10 md:pt-16">
        <h1 className="text-hero font-semibold">{currentSection?.title ?? "Writing"}</h1>
        <p className="mt-3 max-w-[40ch] text-prose text-fg-secondary">
          Things I am learning and thinking about.
        </p>
      </header>

      {hasWriting && (
        <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Subjects" className="flex flex-wrap gap-1">
            {["all", ...subjects].map((subject) => (
              <button
                key={subject}
                type="button"
                aria-pressed={query.subject === subject}
                className="writing-pill"
                onClick={() => update({ subject })}
              >
                {displayWritingLabel(subject)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!currentSection && (
              <FormatMenu value={query.format} formats={formats} onChange={(format) => update({ format })} />
            )}
            <label className="inline-flex min-h-target items-center gap-2 text-sm">
              <span className="text-fg-secondary">Sort</span>
              <select
                className="min-h-target rounded-md border border-control bg-page px-2"
                value={query.sort}
                onChange={(event) => update({ sort: event.target.value === "oldest" ? "oldest" : "newest" })}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
            <ViewToggle view={query.view} onChange={(view) => update({ view })} />
          </div>
        </div>
      )}

      {!hasWriting ? (
        <p className="pt-8 text-prose text-fg-secondary">{emptyMessage}</p>
      ) : visible.length === 0 ? (
        <p className="pt-8 text-prose text-fg-secondary">No writing matches these filters.</p>
      ) : query.view === "grid" ? (
        <ul className="grid items-start gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry) => <li key={entry.slug}><WritingGridItem entry={entry} /></li>)}
        </ul>
      ) : (
        <div className="pt-2">
          {visible.map((entry) => <WritingListItem key={entry.slug} entry={entry} />)}
        </div>
      )}
    </div>
  );
}
