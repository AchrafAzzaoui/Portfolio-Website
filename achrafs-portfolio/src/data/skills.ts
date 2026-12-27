export type Category =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "ml"
  | "other";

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
