import { skills } from "../../data/skills";

const labels: Record<string, string> = {
  frontend: "Front-end",
  backend: "Languages and backend",
  database: "Data",
  devops: "Infrastructure",
  ml: "Machine learning",
  other: "Tools",
};

export default function SkillsSection() {
  return (
    <section className="mt-section" id="skills">
      <h2 className="text-section font-semibold">Skills</h2>
      <dl className="mt-6 space-y-5">
        {skills.map(({ category, skills: items }) => (
          <div key={category} className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-5">
            <dt className="font-semibold">{labels[category] ?? category}</dt>
            <dd className="text-fg-secondary">{items.map((skill) => skill.name).join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
