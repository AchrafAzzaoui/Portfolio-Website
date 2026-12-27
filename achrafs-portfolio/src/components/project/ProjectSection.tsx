import { Link } from "react-router";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";

const HIGHLIGHT_COUNT = 3;

export default function ProjectSection({ showAll = false }: { showAll?: boolean }) {
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, HIGHLIGHT_COUNT);
  const hiddenCount = projects.length - HIGHLIGHT_COUNT;

  return (
    <section
      className="flex flex-col items-center gap-12 mt-section"
      id="projects"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-4 md:gap-6">
          <h2 className="text-section font-semibold mb-6 md:mb-12 text-center">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto w-full max-w-7xl items-stretch">
            {visibleProjects.map((project) => (
              <ProjectCard
                {...project}
                projectSkills={project.skills}
                key={project.id}
              />
            ))}
          </div>
          {!showAll && hiddenCount > 0 && (
            <div className="flex justify-center">
              <Link to="/work" className="inline-link inline-flex min-h-target items-center font-medium">
                View all projects
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
