import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { archiveWork } from "../../content";
import { entryPath, formatContentDate } from "../../content/model";

const HIGHLIGHT_COUNT = 3;
const EMS_SLUG = "rice-ems-scheduling-optimizer";

export default function ProjectSection() {
  const ems = archiveWork.find((project) => project.slug === EMS_SLUG);
  const rest = archiveWork.filter((project) => project.slug !== EMS_SLUG);
  const highlights = [...(ems ? [ems] : []), ...rest].slice(0, HIGHLIGHT_COUNT);

  return (
    <section className="mt-8 w-full max-w-[61.25rem] md:mt-[4.5rem]" id="projects">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-section font-semibold">Selected work</h2>
        <Link to="/work" className="inline-link inline-flex min-h-target items-center font-medium">
          View all projects
        </Link>
      </div>
      <ul className="mt-6">
        {highlights.map(({ slug, title, outcome, published }) => {
          const titleId = `home-project-${slug}`;
          return (
            <li key={slug} className="border-t border-line">
              <Link
                to={entryPath("work", slug)}
                aria-labelledby={titleId}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-5"
              >
                <div className="min-w-0 space-y-2">
                  <h3
                    id={titleId}
                    className="text-xl font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4"
                  >
                    {title}
                  </h3>
                  <p className="max-w-[40rem] text-fg-secondary">{outcome}</p>
                  <time className="block text-sm text-fg-secondary" dateTime={published}>
                    {formatContentDate(published)}
                  </time>
                </div>
                <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
