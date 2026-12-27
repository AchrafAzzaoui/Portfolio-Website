import { skills } from "../../data/skills";

const labels: Record<string, string> = {
  frontend: "Front-end",
  backend: "Back-end",
  database: "Data",
  devops: "Infrastructure",
  ml: "Machine learning",
  other: "Tools",
};

export default function SkillsSection() {
  return (
    <section className="mt-section" id="skills">
      <h2 className="text-section font-semibold">Skills</h2>
      <dl className="mt-6 space-y-4">
        {skills.map(({ category, skills: items }) => (
          <div key={category} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="font-semibold">{labels[category] ?? category}</dt>
            <dd className="text-fg-secondary">{items.map((skill) => skill.name).join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
