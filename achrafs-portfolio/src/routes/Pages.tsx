import { Link } from "react-router";
import ExperienceList from "../components/experience/ExperienceList";
import SkillsSection from "../components/skill/SkillsSection";
import { archiveWork } from "../content";
import { entryPath } from "../content/model";

const titleClass = "text-hero font-display font-semibold";

export function About() {
  return (
    <div className="mx-auto max-w-measure pt-12">
      <h1 className={titleClass}>About</h1>
      <div className="mt-6 space-y-4 text-prose">
        <p>
          I am a senior at Rice University studying Computer Science. I work on backend
          engineering, systems, and applied AI.
        </p>
        <p>
          I was previously a software engineer intern at AWS and LinkedIn. I am looking
          for 2027 new-grad software engineering roles.
        </p>
        <Link to="/resume" className="inline-link inline-flex min-h-target items-center">View résumé</Link>
      </div>

      <section id="experience" className="mt-section">
        <h2 className="text-section font-semibold">Experience</h2>
        <div className="mt-6">
          <ExperienceList />
        </div>
      </section>

      <SkillsSection />

      <section id="interests" className="mt-section">
        <h2 className="text-section font-semibold">Interests</h2>
        <div className="mt-4 space-y-4 text-prose">
          <p>
            I like problems that need a whiteboard and first-principles reasoning, from
            computer systems to applied AI.
          </p>
          <p>
            Outside of work I read and follow soccer. A book I recommend is Michael
            Sandel’s The Tyranny of Merit. More books are on the{" "}
            <Link to="/library" className="inline-link">Library</Link> page.
          </p>
          <p>
            Reach me at{" "}
            <a className="inline-link" href="mailto:aa270@rice.edu">aa270@rice.edu</a>
            {" "}or on{" "}
            <a
              className="inline-link"
              href="https://www.linkedin.com/in/achraf-azzaoui/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

export function Resume() {
  return (
    <div className="mx-auto max-w-measure space-y-10 pt-12 print:pt-0">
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
          {archiveWork.map(({ slug, title }) => (
            <li key={slug}><Link to={entryPath("work", slug)} className="inline-link">{title}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-measure space-y-5 pt-12">
      <p className="text-fg-secondary">404</p>
      <h1 className={titleClass}>Page not found</h1>
      <p className="text-prose">This page does not exist.</p>
      <Link to="/" className="inline-link inline-flex min-h-target items-center">Back to home</Link>
    </div>
  );
}
