import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { entryPath, formatContentDate, type WritingEntry } from "../../content/model";
import { displayWritingLabel, type WritingView } from "../../writing/archive";

function topicLine(entry: WritingEntry) {
  return entry.tags.map((tag) => displayWritingLabel(tag)).join(" · ");
}

export function WritingArchiveItem({
  entry,
  view,
  level = 2,
}: {
  entry: WritingEntry;
  view: WritingView;
  level?: 2 | 3;
}) {
  const titleId = `writing-${entry.slug}`;
  const Heading = level === 2 ? "h2" : "h3";
  const topics = topicLine(entry);

  if (view === "grid") {
    return (
      <article>
        <Link
          to={entryPath("writing", entry.slug)}
          aria-labelledby={titleId}
          className="group flex h-full flex-col"
        >
          {entry.hero && (
            <img
              className="mb-4 aspect-[2/1] w-full rounded-sm bg-surface-muted object-cover"
              src={entry.hero.src}
              alt={entry.hero.alt}
              loading="lazy"
            />
          )}
          <Heading id={titleId} className="text-lg font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
            {entry.title}
          </Heading>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{entry.description}</p>
          <p className="mt-3 text-sm text-fg-secondary">
            {displayWritingLabel(entry.format)}
            {topics && (
              <>
                <span aria-hidden="true"> · </span>
                {topics}
              </>
            )}
          </p>
        </Link>
      </article>
    );
  }

  return (
    <article>
      <Link
        to={entryPath("writing", entry.slug)}
        aria-labelledby={titleId}
        className="group grid gap-3 border-b border-line py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8"
      >
        <span className="min-w-0">
          <Heading id={titleId} className="text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
            {entry.title}
          </Heading>
          <span className="mt-2 block text-fg-secondary">{entry.description}</span>
          <span className="mt-2 block text-sm text-fg-secondary">
            {displayWritingLabel(entry.format)}
            {topics && (
              <>
                <span aria-hidden="true"> · </span>
                {topics}
              </>
            )}
          </span>
        </span>
        <span className="flex items-center gap-3 text-sm text-fg-secondary sm:pt-1">
          <time dateTime={entry.published}>{formatContentDate(entry.published)}</time>
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
        </span>
      </Link>
    </article>
  );
}
