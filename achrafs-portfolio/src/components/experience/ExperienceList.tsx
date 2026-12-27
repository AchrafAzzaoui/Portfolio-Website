import { experiences } from "../../data/experiences";

export default function ExperienceList() {
  return (
    <ol className="space-y-6">
      {experiences.map(({ id, title, company, period, description, skills }) => (
        <li key={id} className="resume-entry border-t border-line pt-4">
          <h3 className="font-semibold">{title} · {company}</h3>
          <p className="text-sm">{period}</p>
          <p className="mt-2">{description}</p>
          {skills.size > 0 && <p className="mt-2 text-sm">{[...skills.keys()].join(" · ")}</p>}
        </li>
      ))}
    </ol>
  );
}
