import { useLocation, useNavigate } from "react-router";
import { WritingNoteItem, WritingPieceCard, WritingSectionHeading } from "../components/writing/WritingCards";
import { writingEntries } from "../content";
import { type WritingSectionSlug } from "../content/model";
import {
  archiveSearchParams,
  displayWritingLabel,
  filterAndSortWriting,
  parseArchiveSearch,
  subjectsInUse,
  writingSectionBySlug,
  writingSections,
  type WritingArchiveQuery,
} from "../writing/archive";

function SubjectFilters({
  subjects,
  subject,
  onChange,
}: {
  subjects: string[];
  subject: string;
  onChange: (subject: string) => void;
}) {
  return (
    <div role="group" aria-label="Subjects" className="flex flex-wrap gap-1">
      {["all", ...subjects].map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={subject === value}
          className="writing-pill"
          onClick={() => onChange(value)}
        >
          {displayWritingLabel(value)}
        </button>
      ))}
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
  const query: WritingArchiveQuery = { ...parsed, format: currentSection?.format ?? "all", view: "grid" };
  const subjects = subjectsInUse(sectionEntries);
  const visible = filterAndSortWriting(sectionEntries, query);
  const hasWriting = sectionEntries.length > 0;
  const emptyMessage = currentSection?.empty ?? "No writing has been published yet.";
  const articles = visible.filter((entry) => entry.format === "article");
  const essays = visible.filter((entry) => entry.format === "essay");
  const notes = visible.filter((entry) => entry.format === "note");
  const longer = [...essays, ...articles];

  function update(next: Partial<WritingArchiveQuery>) {
    const current = parseArchiveSearch(new URLSearchParams(window.location.search));
    const nextQuery = { ...current, ...next, format: "all" as const, view: "list" as const };
    const nextSearch = archiveSearchParams(nextQuery).toString();
    navigate({ pathname, search: nextSearch ? `?${nextSearch}` : "" }, { replace: true });
  }

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-7 pt-10 md:pb-10 md:pt-16">
        <h1 className="text-hero font-semibold">{currentSection?.title ?? "Writing"}</h1>
        <p className="mt-3 max-w-[42ch] text-prose text-fg-secondary">
          {currentSection?.description ?? "Articles, essays, and notes I am learning and thinking about."}
        </p>
      </header>

      {hasWriting && (
        <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          <SubjectFilters subjects={subjects} subject={query.subject} onChange={(subject) => update({ subject })} />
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
        </div>
      )}

      {!hasWriting ? (
        <p className="pt-8 text-prose text-fg-secondary">{emptyMessage}</p>
      ) : visible.length === 0 ? (
        <p className="pt-8 text-prose text-fg-secondary">No writing matches these filters.</p>
      ) : currentSection?.format === "note" ? (
        <div className="pt-6">
          {notes.map((entry) => <WritingNoteItem key={entry.slug} entry={entry} level={2} />)}
        </div>
      ) : currentSection ? (
        <ul className="grid items-start gap-6 pt-8 sm:grid-cols-2">
          {visible.map((entry) => <li key={entry.slug}><WritingPieceCard entry={entry} level={2} /></li>)}
        </ul>
      ) : (
        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.9fr)] lg:gap-12">
          <div className="space-y-10">
            {[writingSections[1], writingSections[0]].map((item) => {
              const pieces = item.format === "essay" ? essays : articles;
              if (pieces.length === 0) return null;
              return (
                <section key={item.slug}>
                  <WritingSectionHeading title={item.title} description={item.description} to={`/writing/${item.slug}`} />
                  <ul className="grid items-start gap-6 sm:grid-cols-2">
                    {pieces.map((entry) => <li key={entry.slug}><WritingPieceCard entry={entry} /></li>)}
                  </ul>
                </section>
              );
            })}
            {longer.length === 0 && notes.length > 0 && (
              <p className="text-prose text-fg-secondary">No articles or essays match these filters.</p>
            )}
          </div>
          {(notes.length > 0 || writingEntries.some((entry) => entry.format === "note")) && (
            <section>
              <WritingSectionHeading
                title="Notes"
                description={writingSections[2].description}
                to="/writing/notes"
              />
              {notes.length === 0 ? (
                <p className="text-sm text-fg-secondary">No notes match these filters.</p>
              ) : (
                notes.map((entry) => <WritingNoteItem key={entry.slug} entry={entry} />)
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
