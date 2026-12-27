import { Link } from "react-router";
import AboutExperience from "../components/layout/AboutExperience";
import ExperienceList from "../components/experience/ExperienceList";
import ProjectSection from "../components/project/ProjectSection";
import SkillsSection from "../components/skill/SkillsSection";
import { workEntries, writingEntries } from "../content";
import { entryPath } from "../content/model";
import { projects } from "../data/projects";

const titleClass = "text-hero font-display font-semibold";

export function About() {
  return (
    <>
      <div className="mx-auto max-w-measure pt-10">
        <h1 className={titleClass}>About</h1>
        <Link to="/resume" className="inline-link mt-3 inline-flex min-h-target items-center">View résumé</Link>
      </div>
      <AboutExperience showAllExperience />
      <SkillsSection />
    </>
  );
}

export function Work() {
  const moreWork = workEntries.filter((entry) => !projects.some(({ slug }) => slug === entry.slug));
  return (
    <>
      <h1 className={`${titleClass} pt-10`}>Work</h1>
      <ProjectSection showAll />
      {moreWork.length > 0 && (
        <ul className="mt-8 space-y-3">
          {moreWork.map((entry) => <li key={entry.slug}><Link className="inline-link" to={entryPath("work", entry.slug)}>{entry.title}</Link></li>)}
        </ul>
      )}
    </>
  );
}

export function Writing() {
  return (
    <div className="mx-auto max-w-measure space-y-4 pt-10">
      <h1 className={titleClass}>Writing</h1>
      {writingEntries.length ? (
        <ul className="space-y-3">
          {writingEntries.map((entry) => <li key={entry.slug}><Link className="inline-link" to={entryPath("writing", entry.slug)}>{entry.title}</Link></li>)}
        </ul>
      ) : <p className="text-prose">No writing has been published yet.</p>}
    </div>
  );
}

export function Resume() {
  return (
    <div className="mx-auto max-w-measure space-y-8 pt-10 print:pt-0">
      <div className="space-y-2">
        <p>Résumé</p>
        <h1 className={`${titleClass} print:text-3xl`}>Achraf Azzaoui</h1>
        <p>Computer Science · Rice University</p>
        <p className="flex flex-wrap gap-x-4">
          <a className="inline-link" href="mailto:aa270@rice.edu">aa270@rice.edu</a>
          <a className="inline-link" href="https://www.linkedin.com/in/achraf-azzaoui/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
        <button type="button" className="no-print inline-link min-h-target" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Experience</h2>
        <ExperienceList />
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Projects</h2>
        <ul className="space-y-2">
          {projects.map(({ slug, title }) => (
            <li key={slug}><Link to={entryPath("work", slug)} className="inline-link">{title}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-measure space-y-4 pt-10">
      <p className="text-fg-secondary">404</p>
      <h1 className={titleClass}>Page not found</h1>
      <p className="text-prose">This page does not exist.</p>
      <Link to="/" className="inline-link inline-flex min-h-target items-center">Back to home</Link>
    </div>
  );
}
