export type ProjectCategory =
  | "Backend Engineering"
  | "Business Automation"
  | "Internal Productivity";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  subtitle: string;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl: string;
  featured: boolean;
  visualType: "backend" | "automation" | "productivity";
  image: string;
};

export const projects: Project[] = [
  {
    slug: "eventhive",
    title: "EventHive",
    category: "Backend Engineering",
    subtitle: "Event & Ticket Booking Platform — Backend API",
    description:
      "A backend API for managing event discovery, authentication, role-based access, and ticket booking workflows.",
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL"],
    highlights: [
      "Authentication",
      "Role-based authorization",
      "Event management",
      "Booking and cancellation",
      "Database transactions",
      "Error handling",
    ],
    githubUrl: "https://github.com/Ashaduzzaman099/eventhive",
    caseStudyUrl: "/projects/eventhive",
    featured: true,
    visualType: "backend",
    image: "/assets/projects/eventhive/project_overview.png",
  },
  {
    slug: "stock-management",
    title: "Stock Management System",
    category: "Business Automation",
    subtitle: "Inventory Management & Tracking",
    description:
      "A business inventory management system built with Google Apps Script and Google Sheets.",
    technologies: ["Google Apps Script", "Google Sheets", "JavaScript"],
    highlights: [
      "Product management",
      "Stock transactions",
      "Current stock tracking",
    ],
    caseStudyUrl: "/projects/stock-management",
    featured: true,
    visualType: "automation",
    image: "/assets/projects/stock-management/dashboard.png",
  },
  {
    slug: "invoice-generator",
    title: "Internal Invoice Generator",
    category: "Internal Productivity",
    subtitle: "Business Productivity Tool",
    description:
      "An internal business productivity tool developed to support invoice-related operational work.",
    technologies: [],
    highlights: [],
    caseStudyUrl: "/projects/invoice-generator",
    featured: true,
    visualType: "productivity",
    image: "/assets/projects/invoice-generator/invoice-form.png",
  },
];
