import { Skill, skills } from "../../data/skills";
import { tagColorSystem } from "../../data/skills";
import SkillTag from "../skill/SkillTag";
import { Category } from "../../data/skills";
import { FiArrowRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { CiGlobe } from "react-icons/ci";
import { useState } from "react";
import { getImageUrl } from "../../utils/getImageUrl";
import ProjectModal from "./ProjectModal";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  projectSkills: Skill[];
  githubLink?: string;
  demoLink?: string;
}

export default function ProjectCard({
  image,
  title,
  description,
  projectSkills,
  githubLink,
  demoLink,
}: ProjectCardProps) {
  const seenNames = new Set<string>();
  const relevantSkills = new Set<Skill>();
  skills
    .flatMap((category) => category.skills)
    .forEach((skill) => {
      const isFound = projectSkills.some((ps) => ps.name === skill.name);
      const isDuplicate = seenNames.has(skill.name);
      if (isFound && !isDuplicate) {
        seenNames.add(skill.name);
        relevantSkills.add(skill);
      }
    });

  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <div className="w-full card-surface flex flex-col rounded-card pb-4">
        <div className="aspect-video  relative overflow-hidden rounded-t-card">
          <img
            src={getImageUrl(image)}
            alt={title}
            className="object-cover w-full h-full"
          />
        </div>
        <div className="px-6 py-3 flex-1 flex flex-col justify-between gap-4">
          <h3 className="text-3xl font-display text-fg font-semibold mt-4 mb-6">
            {title}
          </h3>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-link flex min-h-target w-fit items-center gap-2"
          >
            See more <FiArrowRight className="text-lg" />
          </button>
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
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link inline-flex min-h-target items-center gap-2"
              >
                <FaGithub className="text-xl" />
                <span>View Code</span>
              </a>
            )}
            {demoLink && (
              <a
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link inline-flex min-h-target items-center gap-2"
              >
                <CiGlobe className="text-xl" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        description={description}
        projectSkills={projectSkills}
        githubLink={githubLink}
        demoLink={demoLink}
      />
    </>
  );
}
