import { ArrowRight, NotebookPen } from "lucide-react";
import { Link } from "react-router";
import { entryPath, formatContentDate, type WritingEntry } from "../../content/model";
import { displayWritingLabel } from "../../writing/archive";

export function WritingPieceCard({ entry, level = 3 }: { entry: WritingEntry; level?: 2 | 3 }) {
  const titleId = `writing-${entry.slug}`;
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article>
      <Link
        to={entryPath("writing", entry.slug)}
        aria-labelledby={titleId}
        className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-control"
      >
        {entry.hero && (
          <img
            className="mb-4 aspect-square w-full rounded-sm bg-surface-muted object-cover"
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
          <span aria-hidden="true"> · </span>
          <time dateTime={entry.published}>{formatContentDate(entry.published)}</time>
        </p>
      </Link>
    </article>
  );
}

export function WritingNoteItem({ entry, level = 3 }: { entry: WritingEntry; level?: 2 | 3 }) {
  const titleId = `writing-${entry.slug}`;
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article>
      <Link
        to={entryPath("writing", entry.slug)}
        aria-labelledby={titleId}
        className="group flex items-start gap-3 border-b border-line py-4"
      >
        <NotebookPen aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
        <span className="min-w-0">
          <Heading id={titleId} className="block font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
            {entry.title}
          </Heading>
          <span className="mt-1 block text-sm text-fg-secondary">{entry.description}</span>
        </span>
      </Link>
    </article>
  );
}

export function WritingSectionHeading({
  title,
  description,
  to,
  level = 2,
}: {
  title: string;
  description: string;
  to?: string;
  level?: 2 | 3;
}) {
  const Heading = level === 3 ? "h3" : "h2";
  return (
    <header className="mb-5">
      <Heading className="text-lg font-semibold">
        {to ? (
          <Link to={to} className="inline-flex items-center gap-1 hover:text-accent">
            <span>{title}</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : title}
      </Heading>
      <p className="mt-1 max-w-[36ch] text-sm leading-relaxed text-fg-secondary">{description}</p>
    </header>
  );
}
