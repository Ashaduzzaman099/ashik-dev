export type SkillStatus = "practical" | "developing" | "learning";

export interface TechnicalSkill {
  name: string;
  status: SkillStatus;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: TechnicalSkill[];
}

export const skillStatusLabels: Record<SkillStatus, string> = {
  practical: "Practical project work",
  developing: "Currently developing",
  learning: "Learning / planned",
};

export const technicalSkillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building modern web interfaces and applications.",
    skills: [
      { name: "HTML", status: "practical" },
      { name: "CSS", status: "practical" },
      { name: "JavaScript", status: "practical" },
      { name: "React", status: "practical" },

      { name: "TypeScript", status: "practical" },
      { name: "Next.js", status: "learning" },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Developing server-side applications and APIs.",
    skills: [
      { name: "Node.js", status: "practical" },
      { name: "Express.js", status: "practical" },
      { name: "REST APIs", status: "developing" },
    ],
  },
  {
    id: "database",
    title: "Database & Data Management",
    description: "Working with structured data and relational databases.",
    skills: [
      { name: "PostgreSQL", status: "practical" },
      { name: "SQL", status: "practical" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Tools for development and version control workflows.",
    skills: [
      { name: "Git", status: "practical" },
      { name: "GitHub", status: "practical" },
      { name: "VS Code", status: "practical" },
    ],
  },
  {
    id: "deployment",
    title: "Deployment & DevOps",
    description:
      "Cloud infrastructure, container orchestration, and automated CI/CD pipelines.",
    skills: [
      { name: "Vercel", status: "practical" },
      { name: "Docker", status: "learning" },
      { name: "AWS (EC2 / S3 / ECS)", status: "learning" },
      // { name: "Kubernetes", status: "practical" },
      { name: "Nginx", status: "learning" },
      // { name: "Terraform", status: "practical" },
    ],
  },

  {
    id: "automation",
    title: "Automation & Business Systems",
    description: "Connecting technology with real business workflows.",
    skills: [
      { name: "Google Apps Script", status: "practical" },
      { name: "Google Sheets", status: "practical" },
      { name: "Business Automation", status: "practical" },
    ],
  },
];
