import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { archiveWork, featuredWork } from "../content";
import { entryPath, formatContentDate, type WorkEntry } from "../content/model";

const topicLabels: Record<string, string> = {
  "applied-ai": "Applied AI",
  "computer-vision": "Computer Vision",
  "full-stack": "Full Stack",
  "machine-learning": "Machine Learning",
  nlp: "NLP",
};

function WorkProject({ entry, lead = false }: { entry: WorkEntry; lead?: boolean }) {
  const { hero, outcome, published, slug, tags, title } = entry;
  const Heading = lead ? "h2" : "h3";
  const titleId = `project-${slug}`;
  return (
    <article>
      <Link
        to={entryPath("work", slug)}
        aria-labelledby={titleId}
        className={`group grid gap-4 ${lead ? "items-center md:grid-cols-[5fr_7fr] md:gap-10" : ""}`}
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            {tags.map((tag) => topicLabels[tag] ?? tag.replace(/-/g, " ")).join(" / ")}
          </p>
          <div className="flex items-start gap-3">
            <Heading id={titleId} className={`${lead ? "text-3xl lg:text-4xl" : "text-[1.65rem]"} min-w-0 font-semibold leading-tight tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4`}>
              {title}
            </Heading>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
          </div>
          <p className="max-w-[48ch] text-fg-secondary">{outcome}</p>
          <time className="block text-sm text-fg-secondary" dateTime={published}>{formatContentDate(published)}</time>
        </div>
        {hero && (
          <figure className={lead ? undefined : "md:row-start-1"}>
            <img
              className="aspect-[2/1] w-full rounded-sm border border-line bg-surface object-contain"
              src={hero.src}
              alt={hero.alt}
              loading={lead ? "eager" : "lazy"}
            />
            {hero.caption && <figcaption className="mt-1.5 text-sm text-fg-secondary">{hero.caption}</figcaption>}
          </figure>
        )}
      </Link>
    </article>
  );
}

export default function Work() {
  const [lead] = featuredWork;
  const moreWork = lead ? archiveWork.slice(1) : archiveWork;

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-7 pt-10 md:pb-10 md:pt-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Project archive</p>
        <h1 className="mt-2 text-hero font-semibold">Work</h1>
        <p className="mt-3 max-w-[40ch] text-prose text-fg-secondary">
          Engineering projects in optimization, applied AI, and the web.
        </p>
      </header>
      {lead && (
        <div className="border-y border-line py-6 md:py-9">
          <WorkProject entry={lead} lead />
        </div>
      )}
      {moreWork.length > 0 && (
        <section aria-labelledby="more-work" className="mt-9 md:mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
            <h2 id="more-work" className="text-2xl font-semibold tracking-tight">{lead ? "More projects" : "Projects"}</h2>
            <p className="text-sm text-fg-secondary">{moreWork.length} {moreWork.length === 1 ? "project" : "projects"}</p>
          </div>
          <ul className="grid items-start gap-x-8 gap-y-9 pt-5 md:grid-cols-2">
            {moreWork.map((entry) => <li key={entry.slug}><WorkProject entry={entry} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
