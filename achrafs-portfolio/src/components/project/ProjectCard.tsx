import { Skill, skills } from "../../data/skills";
import { tagColorSystem } from "../../data/skills";
import SkillTag from "../skill/SkillTag";
import { Category } from "../../data/skills";
import { FiArrowRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { CiGlobe } from "react-icons/ci";
import { Link } from "react-router";
import { entryPath, type WorkEntry } from "../../content/model";

export default function ProjectCard({ project }: { project: WorkEntry }) {
  const { slug, hero, title, stack, links } = project;
  const seenNames = new Set<string>();
  const relevantSkills = new Set<Skill>();
  skills
    .flatMap((category) => category.skills)
    .forEach((skill) => {
      const isFound = stack.includes(skill.name);
      const isDuplicate = seenNames.has(skill.name);
      if (isFound && !isDuplicate) {
        seenNames.add(skill.name);
        relevantSkills.add(skill);
      }
    });

  return (
      <div className="w-full card-surface flex flex-col rounded-card pb-4">
        {hero && (
          <div className="aspect-video relative overflow-hidden rounded-t-card">
            <img src={hero.src} alt={hero.alt} className="object-cover w-full h-full" />
          </div>
        )}
        <div className="px-6 py-5 flex-1 flex flex-col justify-between gap-5">
          <h3 className="text-3xl font-display text-fg font-semibold mt-4 mb-6">
            <Link to={entryPath("work", slug)} className="inline-link">
              {title} <FiArrowRight aria-hidden="true" className="inline text-lg" />
            </Link>
          </h3>
          <div className="flex flex-wrap gap-2">
            {Array.from(relevantSkills).map((skill) => (
              <SkillTag
                key={skill.name}
                bgColor={tagColorSystem[skill.category as Category].background}
                textColor={tagColorSystem[skill.category as Category].text}
              >
                {skill.name}
              </SkillTag>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map(({ href, label }) => (
              <a
                key={`${href}:${label}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link inline-flex min-h-target items-center gap-2"
              >
                {href.startsWith("https://github.com/")
                  ? <FaGithub aria-hidden="true" className="text-xl" />
                  : <CiGlobe aria-hidden="true" className="text-xl" />}
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
  );
}
