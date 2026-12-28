import { useLocation, useNavigate } from "react-router";
import { WritingArchiveItem } from "../components/writing/WritingCards";
import WritingTopics from "../components/writing/WritingTopics";
import WritingViewToggle from "../components/writing/WritingViewToggle";
import { writingEntries } from "../content";
import { type WritingSectionSlug } from "../content/model";
import {
  archiveSearchParams,
  filterAndSortWriting,
  parseArchiveSearch,
  subjectsInUse,
  writingSectionBySlug,
  type WritingArchiveQuery,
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
  };
  const subjects = subjectsInUse(sectionEntries);
  const visible = filterAndSortWriting(sectionEntries, query);
  const hasWriting = sectionEntries.length > 0;
  const emptyMessage = currentSection?.empty ?? "No writing has been published yet.";

  function update(next: Partial<WritingArchiveQuery>) {
    const current = parseArchiveSearch(new URLSearchParams(window.location.search));
    const nextQuery: WritingArchiveQuery = {
      ...current,
      ...next,
      formats: currentSection ? [] : (next.formats ?? current.formats),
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
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <WritingTopics
            subjects={subjects}
            selected={query.subjects}
            onChange={(subjects) => update({ subjects })}
          />
          <WritingViewToggle view={query.view} onChange={(view) => update({ view })} />
        </div>
      )}

      {!hasWriting ? (
        <p className="pt-10 text-prose text-fg-secondary">{emptyMessage}</p>
      ) : visible.length === 0 ? (
        <p className="pt-10 text-prose text-fg-secondary">No writing matches these filters.</p>
      ) : (
        <ul className={query.view === "grid" ? "grid items-start gap-x-10 gap-y-12 pt-10 sm:grid-cols-2" : "pt-2"}>
          {visible.map((entry) => (
            <li key={entry.slug}>
              <WritingArchiveItem entry={entry} view={query.view} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
