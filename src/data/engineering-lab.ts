export type LabCategory =
  | "Backend Engineering"
  | "API Design"
  | "Database Concepts"
  | "Development Principles";

export type LabEntry = {
  title: string;
  category: LabCategory;
  description: string;
  topics: string[];
  status: "exploring" | "practicing" | "applied";
};

export const engineeringLab: LabEntry[] = [
  {
    title: "Layered Backend Architecture",
    category: "Backend Engineering",
    description:
      "Exploring how routes, controllers, services, and repositories separate HTTP handling, business logic, and database operations.",
    topics: [
      "Route organization",
      "Controller responsibilities",
      "Service layer",
      "Repository pattern",
    ],
    status: "applied",
  },
  {
    title: "Authentication & Access Control",
    category: "Backend Engineering",
    description:
      "Understanding how JWT authentication, role-based authorization, and resource ownership checks protect API operations.",
    topics: [
      "JWT authentication",
      "Role-based authorization",
      "Resource ownership",
    ],
    status: "applied",
  },
  {
    title: "REST API Design",
    category: "API Design",
    description:
      "Practicing structured API endpoints, HTTP methods, status codes, request validation, and consistent error responses.",
    topics: [
      "REST conventions",
      "HTTP status codes",
      "Request validation",
      "Error handling",
    ],
    status: "practicing",
  },
  {
    title: "Database Transactions",
    category: "Database Concepts",
    description:
      "Exploring transaction boundaries, rollback behavior, row-level locking, and consistency in booking workflows.",
    topics: [
      "ACID principles",
      "BEGIN / COMMIT / ROLLBACK",
      "Row-level locking",
      "Concurrency",
    ],
    status: "applied",
  },
  {
    title: "SQL & Data Access",
    category: "Database Concepts",
    description:
      "Working with relational data, PostgreSQL queries, parameterized SQL, and structured database access.",
    topics: [
      "PostgreSQL",
      "Parameterized queries",
      "Relational data",
      "Repository layer",
    ],
    status: "applied",
  },
  {
    title: "Business Process Automation",
    category: "Development Principles",
    description:
      "Applying software and spreadsheet automation to practical inventory, invoice, and operational workflows.",
    topics: [
      "Workflow analysis",
      "Google Apps Script",
      "Data management",
      "Operational efficiency",
    ],
    status: "applied",
  },
];

export const labStatusLabels = {
  exploring: "Exploring",
  practicing: "Practicing",
  applied: "Applied in Projects",
} as const;
