import { Link } from "react-router";
import { writingEntries } from "../../content";
import { entryPath, formatContentDate } from "../../content/model";
import { displayWritingLabel } from "../../writing/archive";

const CARD_COUNT = 3;
const NOTE_COUNT = 4;

export default function WritingPreview() {
  const pieces = writingEntries.filter((entry) => entry.format !== "note").slice(0, CARD_COUNT);
  const notes = writingEntries.filter((entry) => entry.format === "note").slice(0, NOTE_COUNT);

  return (
    <section className="mx-auto mt-section w-full max-w-7xl" id="writing">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-section font-semibold">Writing</h2>
        <Link to="/writing" className="inline-link inline-flex min-h-target items-center font-medium">
          All writing
        </Link>
      </div>

      {writingEntries.length === 0 ? (
        <p className="text-prose text-fg-secondary">No writing has been published yet.</p>
      ) : (
        <div className="space-y-10">
          {pieces.length > 0 && (
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {pieces.map((entry) => (
                <li key={entry.slug}>
                  <Link to={entryPath("writing", entry.slug)} className="group block">
                    {entry.hero && (
                      <img
                        className="mb-3 aspect-[3/2] w-full rounded-sm border border-line bg-surface object-cover"
                        src={entry.hero.src}
                        alt={entry.hero.alt}
                        loading="lazy"
                      />
                    )}
                    <p className="text-sm text-fg-secondary">{displayWritingLabel(entry.format)}</p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                      {entry.title}
                    </h3>
                    <time className="mt-2 block text-sm text-fg-secondary" dateTime={entry.published}>
                      {formatContentDate(entry.published)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {notes.length > 0 && (
            <div>
              <h3 className="mb-3 text-lg font-semibold">Notes</h3>
              <ul>
                {notes.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      to={entryPath("writing", entry.slug)}
                      className="flex min-h-target items-baseline justify-between gap-4 border-b border-line py-3 hover:text-accent"
                    >
                      <span className="font-medium">{entry.title}</span>
                      <time className="shrink-0 text-sm text-fg-secondary" dateTime={entry.published}>
                        {formatContentDate(entry.published)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
