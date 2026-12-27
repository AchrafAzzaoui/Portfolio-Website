import profileImage from "../../assets/Profile_Picture.png";
import { Link } from "react-router";
import { RESUME_PDF_PATH } from "../../data/resume";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="grid items-center gap-10 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:py-16 md:gap-12"
    >
      <div className="text-center md:text-left">
        <h1 className="text-hero font-display font-semibold">
          Backend engineering, systems, and applied AI.
        </h1>
        <p className="mt-6 text-prose text-fg-secondary">
          I am a senior at Rice University studying Computer Science. I work on backend
          engineering, systems, and applied AI. I worked at AWS in Fall 2026 and at
          LinkedIn in Summer 2026 as a software engineering intern. I am looking for
          2027 new-grad software engineering roles.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:justify-start">
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-target items-center rounded-md bg-accent px-4 font-semibold text-on-accent hover:bg-accent-hover"
          >
            View résumé
          </a>
          <Link to="/about" className="inline-link inline-flex min-h-target items-center font-medium">
            More about me
          </Link>
        </div>
      </div>
      <div className="relative w-full max-w-72 justify-self-center md:max-w-[21rem]">
        <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl border border-control" />
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <img
            src={profileImage}
            alt="Achraf Azzaoui"
            className="h-full w-full scale-150 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
