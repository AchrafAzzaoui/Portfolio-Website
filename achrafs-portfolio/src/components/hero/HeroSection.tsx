import profileImage from "../../assets/Profile_Picture.png";
import { Link } from "react-router";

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
          Previous SWE intern at AWS and LinkedIn.
        </p>
        <Link
          to="/resume"
          className="mt-6 inline-flex min-h-target items-center rounded-md bg-accent px-4 font-semibold text-on-accent hover:bg-accent-hover"
        >
          View résumé
        </Link>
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
