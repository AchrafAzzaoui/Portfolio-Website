import { Link } from "react-router";

const homepageRoles = [
  {
    company: "AWS",
    summary: "Data center technician tool for rack-level bills of materials",
    period: "September 2026 - December 2026",
  },
  {
    company: "LinkedIn",
    summary: "Agent-driven sales quote mutations",
    period: "May 2026 - August 2026",
  },
  {
    company: "Air Alliance",
    summary: "Real-time air-quality monitoring",
    period: "September 2025 - May 2026",
  },
  {
    company: "RSM",
    summary: "AI thought leadership generator",
    period: "June 2025 - August 2025",
  },
];

export default function HomeExperienceList() {
  return (
    <section id="experience" className="mt-section w-full max-w-[61.25rem]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-section font-semibold">Experience</h2>
        <Link to="/about#experience" className="inline-link inline-flex min-h-target items-center font-medium">
          Full timeline
        </Link>
      </div>
      <ul className="mt-6">
        {homepageRoles.map(({ company, summary, period }) => (
          <li key={company} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
            <div>
              <h3 className="font-semibold">{company}</h3>
              <p className="mt-1 max-w-[40rem] text-fg-secondary">{summary}</p>
            </div>
            <p className="text-sm text-fg-secondary sm:pt-1 sm:text-right">{period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
