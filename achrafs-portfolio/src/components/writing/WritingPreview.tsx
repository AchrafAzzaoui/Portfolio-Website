import { Link } from "react-router";
import { writingEntries } from "../../content";
import { writingSections } from "../../writing/archive";
import { WritingNoteItem, WritingPieceCard, WritingSectionHeading } from "./WritingCards";

const CARD_COUNT = 4;
const NOTE_COUNT = 6;

export default function WritingPreview() {
  const essays = writingEntries.filter((entry) => entry.format === "essay").slice(0, CARD_COUNT);
  const articles = writingEntries.filter((entry) => entry.format === "article").slice(0, CARD_COUNT);
  const notes = writingEntries.filter((entry) => entry.format === "note").slice(0, NOTE_COUNT);
  const longer = [...essays, ...articles];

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
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.9fr)] lg:gap-12">
          <div className="space-y-10">
            {essays.length > 0 && (
              <div>
                <WritingSectionHeading
                  title="Essays"
                  description={writingSections[1].description}
                  to="/writing/essays"
                  level={3}
                />
                <ul className="grid gap-6 sm:grid-cols-2">
                  {essays.map((entry) => <li key={entry.slug}><WritingPieceCard entry={entry} /></li>)}
                </ul>
              </div>
            )}
            {articles.length > 0 && (
              <div>
                <WritingSectionHeading
                  title="Articles"
                  description={writingSections[0].description}
                  to="/writing/articles"
                  level={3}
                />
                <ul className="grid gap-6 sm:grid-cols-2">
                  {articles.map((entry) => <li key={entry.slug}><WritingPieceCard entry={entry} /></li>)}
                </ul>
              </div>
            )}
            {longer.length === 0 && (
              <p className="text-prose text-fg-secondary">No articles or essays have been published yet.</p>
            )}
          </div>
          {notes.length > 0 && (
            <div>
              <WritingSectionHeading
                title="Notes"
                description={writingSections[2].description}
                to="/writing/notes"
                level={3}
              />
              {notes.map((entry) => <WritingNoteItem key={entry.slug} entry={entry} />)}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
