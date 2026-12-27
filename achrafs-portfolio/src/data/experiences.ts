type Category = "frontend" | "backend" | "database" | "devops" | "ml";

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  skills: Map<string, Category>; // Type-safe category
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Software Engineer Intern",
    company: "AWS",
    period: "September 2026 - December 2026",
    description:
      "Shipped a data center technician tool that resolves hardware identifiers to a rack-level bill of materials, with ranked interchangeable-part alternatives per slot, backed by live spare-inventory availability. Designed a DataLoader-style batcher under React Query that merges same-tick lookups into single set-based API calls. Profiled request waterfalls across 9 search paths and cut serial round trips, reducing render latency by 68%. Developed a React Query cache telemetry layer that reports cache hits, misses, and stale-time refetches to CloudWatch.",
    skills: new Map([]),
  },
  {
    id: 2,
    title: "Software Engineer Intern",
    company: "LinkedIn",
    period: "May 2026 - August 2026",
    description:
      "Built a Java gRPC service exposing six mutation RPCs for agent-driven modification of enterprise sales quotes. Architected a parallelized eligibility evaluation pipeline for quote edits, with exception outcome mapping for safe retries. Built a LangGraph quote mutation agent with a dependency-ordered execution planner and session-scoped caching.",
    skills: new Map([
      ["Java", "backend"],
      ["gRPC", "backend"],
      ["LangGraph", "ml"],
    ]),
  },
  {
    id: 3,
    title: "Software Engineer Intern",
    company: "Air Alliance",
    period: "September 2025 - May 2026",
    description:
      "Deployed a real-time air-quality dashboard in Django and PostgreSQL ingesting 5,000+ daily sensor readings. Built an event-driven backend with Celery and Redis to parallelize ingestion from PurpleAir and Sensit APIs. Implemented Twilio SMS alerting for pollutant spikes, serving 50,000+ residents across 15 regions.",
    skills: new Map([
      ["Django", "backend"],
      ["PostgreSQL", "database"],
      ["Celery", "backend"],
      ["Redis", "database"],
    ]),
  },
  {
    id: 4,
    title: "Software Engineer Intern",
    company: "RSM",
    period: "June 2025 - August 2025",
    description:
      "Deployed a full-stack AI thought leadership generator on Azure DevOps with Next.js, FastAPI, and LangGraph, reducing first-draft time by 50%. Designed normalized Azure SQL schemas with junction and version tables. Implemented role-based project sharing with Azure AD and JWT-protected FastAPI endpoints.",
    skills: new Map([
      ["FastAPI", "backend"],
      ["LangGraph", "ml"],
      ["Azure DevOps", "devops"],
    ]),
  },
  {
    id: 5,
    title: "Teaching Assistant",
    company: "CodePath",
    period: "June 2025 - August 2025",
    description:
      "Facilitated weekly Data Structures and Algorithms classes by leading 200+ students through algorithmic problem-solving exercises. Led weekly study halls to provide 1:1 support, debug code, and reinforce core concepts ahead of technical interviews.",
    skills: new Map([]),
  },
  {
    id: 6,
    title: "Research Assistant",
    company: "Rice School of Engineering",
    period: "May 2025 - Present",
    description:
      "Building interactive educational tools for computer systems under the mentorship of Dr. Rebecca Schreib.",
    skills: new Map([
      ["Python", "backend"],
      ["Assembly", "backend"],
    ]),
  },
  {
    id: 7,
    title: "ML Engineer Intern",
    company: "Open City Labs",
    period: "Dec 2024 - Apr 2025",
    description:
      "Developed production RAG system and REST APIs processing medical terminology data with vector embeddings and semantic search. Implemented multi-database architecture integrating Milvus vector database and MongoDB for UMLS medical code standardization and intelligent document retrieval.",
    skills: new Map([
      ["Milvus", "database"],
      ["MongoDB", "database"],
      ["FastAPI", "backend"],
      ["Python", "backend"],
      ["LLMs", "ml"],
    ]),
  },
  {
    id: 8,
    title: "Data Science Research Assistant",
    company: "Jones School of Business",
    period: "Jan 2024 - Jan 2025",
    description:
      "Engineered ETL pipelines using Google Cloud and BigQuery to process over 1TB of foottraffic data. Implemented causal inference analysis using difference-in-differences methodology and propensity score matching.",
    skills: new Map([
      ["BigQuery", "database"],
      ["Python", "ml"],
      ["Docker", "devops"],
      ["Google Cloud", "devops"],
      ["Causal Inference", "ml"],
    ]),
  },
  {
    id: 9,
    title: "Software Engineer Intern",
    company: "Levytation",
    period: "May 2024 - Aug 2024",
    description:
      "Developed a time series forecasting pipeline using XGBoost and LSTM Neural Networks, achieving 90% accuracy. Built Flask REST API with MongoDB caching and implemented BERT-based sentiment analysis system.",
    skills: new Map([
      ["Flask", "backend"],
      ["MongoDB", "database"],
      ["Python", "backend"],
      ["Tensorflow", "ml"],
      ["Modal", "devops"],
    ]),
  },
];
