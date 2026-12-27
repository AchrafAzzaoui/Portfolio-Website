import { useLocation, useNavigate } from "react-router";
import WritingFilters from "../components/writing/WritingFilters";
import { WritingNoteItem, WritingPieceCard, WritingSectionHeading } from "../components/writing/WritingCards";
import { writingEntries } from "../content";
import { type WritingSectionSlug } from "../content/model";
import {
  archiveSearchParams,
  displayWritingLabel,
  displayWritingType,
  filterAndSortWriting,
  formatsInUse,
  parseArchiveSearch,
  subjectsInUse,
  topicCounts,
  typeCounts,
  writingSectionBySlug,
  writingSections,
  type WritingArchiveQuery,
  type WritingFormat,
} from "../writing/archive";

export default function Writing({ section }: { section?: WritingSectionSlug }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const currentSection = section ? writingSectionBySlug(section) : undefined;
  const sectionEntries = currentSection
    ? writingEntries.filter((entry) => entry.format === currentSection.format)
    : writingEntries;
  const parsed = parseArchiveSearch(new URLSearchParams(search));
  const query: WritingArchiveQuery = {
    ...parsed,
    formats: currentSection ? [currentSection.format] : parsed.formats,
    view: "grid",
  };
  const subjects = subjectsInUse(sectionEntries);
  const types = formatsInUse(sectionEntries);
  const subjectCounts = topicCounts(sectionEntries, currentSection ? [] : query.formats);
  const formatCounts = typeCounts(sectionEntries, query.subjects);
  const visible = filterAndSortWriting(sectionEntries, query);
  const hasWriting = sectionEntries.length > 0;
  const emptyMessage = currentSection?.empty ?? "No writing has been published yet.";
  const articles = visible.filter((entry) => entry.format === "article");
  const essays = visible.filter((entry) => entry.format === "essay");
  const notes = visible.filter((entry) => entry.format === "note");
  const longer = [...essays, ...articles];

  function update(next: Partial<WritingArchiveQuery>) {
    const current = parseArchiveSearch(new URLSearchParams(window.location.search));
    const nextQuery: WritingArchiveQuery = {
      ...current,
      ...next,
      formats: currentSection ? [] : (next.formats ?? current.formats),
      view: "list",
    };
    const nextSearch = archiveSearchParams(nextQuery).toString();
    navigate({ pathname, search: nextSearch ? `?${nextSearch}` : "" }, { replace: true });
  }

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-8 pt-12 md:pb-12 md:pt-16">
        <h1 className="text-hero font-semibold">{currentSection?.title ?? "Writing"}</h1>
        <p className="mt-4 max-w-[42ch] text-prose text-fg-secondary">
          {currentSection?.description ?? "Articles, essays, and notes I am learning and thinking about."}
        </p>
      </header>

      {hasWriting && (
        <div className="flex flex-col gap-4 border-y border-line py-5 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <WritingFilters
              label="Topics"
              emptyLabel="All Topics"
              pluralNoun="topics"
              options={subjects.map((subject) => ({
                value: subject,
                label: displayWritingLabel(subject),
                count: subjectCounts.get(subject) ?? 0,
              }))}
              selected={query.subjects}
              onChange={(subjects) => update({ subjects })}
            />
            {!currentSection && (
              <WritingFilters
                label="Types"
                emptyLabel="All Types"
                pluralNoun="types"
                options={types.map((format) => ({
                  value: format,
                  label: displayWritingType(format),
                  count: formatCounts.get(format) ?? 0,
                }))}
                selected={query.formats}
                onChange={(formats) => update({ formats: formats as WritingFormat[] })}
              />
            )}
          </div>
          <label className="inline-flex min-h-target items-center gap-3 text-sm">
            <span className="text-fg-secondary">Sort</span>
            <select
              className="min-h-target rounded-md border border-control bg-page px-3"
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
        <p className="pt-10 text-prose text-fg-secondary">{emptyMessage}</p>
      ) : visible.length === 0 ? (
        <p className="pt-10 text-prose text-fg-secondary">No writing matches these filters.</p>
      ) : currentSection?.format === "note" ? (
        <div className="pt-8">
          {notes.map((entry) => <WritingNoteItem key={entry.slug} entry={entry} level={2} />)}
        </div>
      ) : currentSection ? (
        <ul className="grid items-start gap-7 pt-10 sm:grid-cols-2">
          {visible.map((entry) => <li key={entry.slug}><WritingPieceCard entry={entry} level={2} /></li>)}
        </ul>
      ) : (
        <div className="grid gap-12 pt-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.9fr)] lg:gap-14">
          <div className="space-y-12">
            {[writingSections[1], writingSections[0]].map((item) => {
              const pieces = item.format === "essay" ? essays : articles;
              if (pieces.length === 0) return null;
              return (
                <section key={item.slug}>
                  <WritingSectionHeading title={item.title} description={item.description} to={`/writing/${item.slug}`} />
                  <ul className="grid items-start gap-7 sm:grid-cols-2">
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
