import { experiences, type Experience } from "../../data/experiences";

function Technologies({ skills }: { skills: Experience["skills"] }) {
  if (skills.size === 0) return null;
  return <p className="mt-3 text-sm text-fg-secondary">{[...skills.keys()].join(" · ")}</p>;
}

function ExperienceMeta({ experience }: { experience: Experience }) {
  return (
    <div>
      <h3 className="font-semibold">{experience.company}</h3>
      <p className="mt-1 text-sm text-fg-secondary">{experience.title}</p>
      {experience.employmentType && (
        <p className="text-sm text-fg-secondary">{experience.employmentType}</p>
      )}
      <p className="mt-1 text-sm text-fg-secondary">{experience.period}</p>
    </div>
  );
}

function FeaturedExperience({ experience }: { experience: Experience }) {
  return (
    <li className="resume-entry grid gap-4 border-t border-line py-6 md:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)] md:gap-10">
      <ExperienceMeta experience={experience} />
      <div className="max-w-[42.5rem]">
        {experience.summary && <p>{experience.summary}</p>}
        {experience.highlights && experience.highlights.length > 0 && (
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {experience.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <Technologies skills={experience.skills} />
      </div>
    </li>
  );
}

function AdditionalExperience({ experience }: { experience: Experience }) {
  return (
    <li className="resume-entry grid gap-3 border-t border-line py-5 md:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)] md:gap-10">
      <ExperienceMeta experience={experience} />
      <div className="max-w-[42.5rem]">
        {experience.description && <p className="text-fg-secondary">{experience.description}</p>}
        <Technologies skills={experience.skills} />
      </div>
    </li>
  );
}

export default function ExperienceList() {
  const featured = experiences.filter((experience) => experience.featured);
  const additional = experiences.filter((experience) => !experience.featured);

  return (
    <div>
      <ol>
        {featured.map((experience) => (
          <FeaturedExperience key={experience.id} experience={experience} />
        ))}
      </ol>
      <h3 className="mt-10 text-xl font-semibold">Additional experience</h3>
      <ol className="mt-4">
        {additional.map((experience) => (
          <AdditionalExperience key={experience.id} experience={experience} />
        ))}
      </ol>
    </div>
  );
}
