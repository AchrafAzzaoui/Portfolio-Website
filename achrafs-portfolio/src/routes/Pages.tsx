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
          I am a senior at Rice University studying Computer Science. I worked at AWS in
          Fall 2026 and at LinkedIn in Summer 2026 as a software engineering intern.
        </p>
        <p>
          I enjoy tackling difficult problems and thinking at the systems layer, whether
          that means getting close to the hardware, like my educational Assembly
          Visualizer for Computer Organization at Rice, or working through problems that
          need a whiteboard and first-principles reasoning.
        </p>
        <p>
          Some of my favorite problems have looked pretty distinct: building that
          Assembly Visualizer, designing profitable algorithmic trading strategies for
          the IMC Prosperity trading competition that are somehow not overfit, and
          creating safe, stateful agent harnesses at LinkedIn.
        </p>
        <p>
          I am planning a hashing project about distributing keys across servers. The
          baseline is to implement several hashing strategies and compare how evenly they
          spread keys, how many keys move when a server is added or removed, and what
          lookup, membership updates, and routing metadata cost.
        </p>
        <p>
          Outside of work, I love to read. I would highly recommend Michael Sandel's The
          Tyranny of Merit: What's Become of the Common Good? I also love to play and
          watch soccer (visca barca!). More books are on the{" "}
          <Link to="/library" className="inline-link">Library</Link> page.
        </p>
        <p>
          I am looking for 2027 new-grad software engineering roles. I am open to a wide
          variety of domains and product areas; what matters most to me is getting to
          work on hard problems with great engineers, particularly across backend
          engineering, ML/AI, and infrastructure.
        </p>
        <p>
          If you think I would be a good fit for your team, want to collaborate on a
          project, or just want to chat, feel free to reach out at{" "}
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
        <Link to="/resume" className="inline-link inline-flex min-h-target items-center">View résumé</Link>
      </div>

      <section id="experience" className="mt-section">
        <h2 className="text-section font-semibold">Experience</h2>
        <div className="mt-6">
          <ExperienceList />
        </div>
      </section>

      <SkillsSection />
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
