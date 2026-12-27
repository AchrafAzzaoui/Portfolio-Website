import profileImage from "../../assets/Profile_Picture.png";
import { Link } from "react-router";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="grid items-center mt-4 py-6 gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:py-12 md:gap-10"
    >
      <div className="text-center md:text-left">
        <h1 className="text-hero font-display font-semibold">
          I'm Achraf, a software engineer.
        </h1>
        <p className="text-prose text-fg-secondary mt-6">
          CS senior at Rice. SWE intern at Amazon, previously @ LinkedIn.
        </p>
        <Link to="/resume" className="inline-link mt-4 inline-flex min-h-target items-center font-semibold">
          View résumé
        </Link>
      </div>
      <div className="relative w-full max-w-72 md:max-w-[21rem] justify-self-center">
        <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl border border-control" />
        <div className="relative aspect-square rounded-xl overflow-hidden">
          <img
            src={profileImage}
            alt="Achraf Azzaoui"
            className="w-full h-full object-cover scale-150"
          />
        </div>
      </div>
    </section>
  );
}
