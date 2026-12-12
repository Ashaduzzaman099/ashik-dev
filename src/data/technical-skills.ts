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
      { name: "Next.js", status: "developing" },
      { name: "TypeScript", status: "developing" },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Developing server-side applications and APIs.",
    skills: [
      { name: "Node.js", status: "developing" },
      { name: "Express.js", status: "developing" },
      { name: "REST APIs", status: "developing" },
    ],
  },
  {
    id: "database",
    title: "Database & Data Management",
    description: "Working with structured data and relational databases.",
    skills: [
      { name: "PostgreSQL", status: "developing" },
      { name: "SQL", status: "developing" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Tools for development and version control workflows.",
    skills: [
      { name: "Git", status: "learning" },
      { name: "GitHub", status: "learning" },
      { name: "VS Code", status: "practical" },
    ],
  },
  {
    id: "deployment",
    title: "Deployment",
    description: "Modern application hosting and deployment.",
    skills: [{ name: "Vercel", status: "learning" }],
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
