import { Link } from "react-router";
import { writingEntries } from "../../content";
import { entryPath, formatContentDate } from "../../content/model";
import { displayWritingLabel } from "../../writing/archive";

export default function WritingPreview() {
  const recent = writingEntries;

  return (
    <section className="mt-section w-full max-w-[61.25rem]" id="writing">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-section font-semibold">Writing</h2>
        <Link to="/writing" className="inline-link inline-flex min-h-target items-center font-medium">
          All writing
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="mt-6 text-prose text-fg-secondary">No writing has been published yet.</p>
      ) : (
        <ul className="mt-6">
          {recent.map((entry) => {
            const titleId = `home-writing-${entry.slug}`;
            return (
              <li key={entry.slug} className="border-t border-line">
                <Link
                  to={entryPath("writing", entry.slug)}
                  aria-labelledby={titleId}
                  className="group block py-5"
                >
                  <h3
                    id={titleId}
                    className="text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4"
                  >
                    {entry.title}
                  </h3>
                  <p className="mt-2 max-w-[40rem] text-fg-secondary">{entry.description}</p>
                  <p className="mt-2 text-sm text-fg-secondary">
                    {displayWritingLabel(entry.format)}
                    <span aria-hidden="true"> · </span>
                    <time dateTime={entry.published}>{formatContentDate(entry.published)}</time>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
