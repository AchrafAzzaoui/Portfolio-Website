import { Link } from "react-router";
import { archiveWork } from "../../content";
import ProjectCard from "./ProjectCard";

const HIGHLIGHT_COUNT = 3;
const EMS_SLUG = "rice-ems-scheduling-optimizer";

export default function ProjectSection() {
  const ems = archiveWork.find((project) => project.slug === EMS_SLUG);
  const rest = archiveWork.filter((project) => project.slug !== EMS_SLUG);
  const highlights = [...(ems ? [ems] : []), ...rest].slice(0, HIGHLIGHT_COUNT);

  return (
    <section className="mt-section flex flex-col items-center gap-12" id="projects">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-section font-semibold">Work</h2>
            <Link to="/work" className="inline-link inline-flex min-h-target items-center font-medium">
              View all projects
            </Link>
          </div>
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
