import { FaCss3Alt } from "react-icons/fa";
import { CiServer } from "react-icons/ci";
import { ReactNode } from "react";
import { createElement } from "react";
import { FaDatabase } from "react-icons/fa";
import { FaDocker } from "react-icons/fa";
import { FaPython } from "react-icons/fa6";
import { MdMiscellaneousServices } from "react-icons/md";

export type Category =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "ml"
  | "other";

export const tagColorSystem: Record<
  Category,
  { background: string; text: string; icon?: ReactNode }
> = {
  frontend: {
    background: "bg-skill-frontend/20",
    text: "text-skill-frontend",
    icon: createElement(FaCss3Alt),
  },
  backend: {
    background: "bg-skill-backend/20",
    text: "text-skill-backend",
    icon: createElement(CiServer),
  },
  database: {
    background: "bg-skill-database/20",
    text: "text-skill-database",
    icon: createElement(FaDatabase),
  },
  devops: {
    background: "bg-skill-devops/20",
    text: "text-skill-devops",
    icon: createElement(FaDocker),
  },
  ml: {
    background: "bg-skill-ml/20",
    text: "text-skill-ml",
    icon: createElement(FaPython),
  },
  other: {
    background: "bg-skill-other/20",
    text: "text-skill-other",
    icon: createElement(MdMiscellaneousServices),
  },
};
export interface Skill {
  name: string;
  category: Category;
}
export interface SkillCategory {
  category: Category;
  skills: Skill[];
}
export const skills: SkillCategory[] = [
  {
    category: "backend",
    skills: [
      { name: "Python", category: "backend" },
      { name: "Java", category: "backend" },
      { name: "TypeScript", category: "backend" },
      { name: "Go", category: "backend" },
      { name: "C", category: "backend" },
      { name: "C++", category: "backend" },
      { name: "FastAPI", category: "backend" },
      { name: "Django", category: "backend" },
      { name: "Node.js", category: "backend" },
      { name: "Spring Boot", category: "backend" },
      { name: "gRPC", category: "backend" },
      { name: "Celery", category: "backend" },
    ],
  },
  {
    category: "database",
    skills: [
      { name: "Redis", category: "database" },
      { name: "PostgreSQL", category: "database" },
      { name: "MySQL", category: "database" },
      { name: "SQLAlchemy", category: "database" },
      { name: "MongoDB", category: "database" },
      { name: "Milvus", category: "database" },
    ],
  },
  {
    category: "ml",
    skills: [
      { name: "PyTorch", category: "ml" },
      { name: "Scikit-learn", category: "ml" },
      { name: "LangGraph", category: "ml" },
      { name: "LangChain", category: "ml" },
      { name: "Gurobi", category: "ml" },
    ],
  },
  {
    category: "devops",
    skills: [
      { name: "Linux", category: "devops" },
      { name: "Git", category: "devops" },
      { name: "Docker", category: "devops" },
      { name: "Azure DevOps", category: "devops" },
    ],
  },
];
