import HeroSection from "../components/hero/HeroSection";
import ProjectSection from "../components/project/ProjectSection";
import ContactForm from "../components/contact/ContactSection";
import WritingPreview from "../components/writing/WritingPreview";
import { Link } from "react-router";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectSection />
      <WritingPreview />
      <section id="about" className="mx-auto mt-section max-w-measure">
        <h2 className="text-section font-semibold">About</h2>
        <p className="mt-4 text-prose text-fg-secondary">
          CS senior at Rice. Full timeline, skills, and interests are on the About page.
        </p>
        <Link to="/about" className="inline-link mt-3 inline-flex min-h-target items-center font-medium">
          About Achraf
        </Link>
      </section>
      <section id="experience" className="mx-auto mt-section max-w-measure">
        <h2 className="text-section font-semibold">Experience</h2>
        <p className="mt-4 text-prose text-fg-secondary">
          Previous SWE intern at AWS and LinkedIn. The full timeline is on About.
        </p>
        <Link to="/about#experience" className="inline-link mt-3 inline-flex min-h-target items-center font-medium">
          Full timeline
        </Link>
      </section>
      <section id="skills" className="mx-auto mt-section max-w-measure">
        <h2 className="text-section font-semibold">Skills</h2>
        <p className="mt-4 text-prose text-fg-secondary">
          Condensed skills are on the About page.
        </p>
        <Link to="/about#skills" className="inline-link mt-3 inline-flex min-h-target items-center font-medium">
          Skills and interests
        </Link>
      </section>
      <ContactForm />
    </>
  );
}
