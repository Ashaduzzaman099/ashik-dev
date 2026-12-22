export type CaseStudySection = {
  title: string;
  description: string;
  points: string[];
};

export type ProjectCaseStudy = {
  overview: string;
  problemStatement?: string;
  objective?: string;
  architecture?: string;
  technologies: string[];
  coreFeatures: string[];
  implementation?: CaseStudySection[];
  challenges?: CaseStudySection[];
  visuals?: {
    type: "screenshot" | "diagram";
    src: string;
    alt: string;
    caption?: string;
  }[];
  learningOutcomes?: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  eventhive: {
    overview:
      "EventHive is an event and ticket booking platform developed as a modular RESTful backend API. It supports attendee and organizer workflows, event management, ticket booking, and booking cancellation.",

    problemStatement:
      "The platform needs to manage users with different roles, event ownership, ticket availability, and booking operations while protecting data consistency.",

    objective:
      "Build a structured backend API with authentication, role-based access, event management, and reliable booking workflows.",

    architecture:
      "Feature-based layered architecture: Route → Controller → Service → Repository. Routes define endpoints, controllers handle HTTP requests, services coordinate business logic, and repositories handle parameterized database queries.",

    technologies: [
      "Node.js",
      "Express.js 5",
      "TypeScript",
      "PostgreSQL",
      "node-postgres (pg)",
      "JWT",
      "bcrypt",
    ],

    coreFeatures: [
      "User registration and login",
      "JWT authentication",
      "Role-based authorization",
      "Event creation and management",
      "Event ownership validation",
      "Ticket booking",
      "Booking history",
      "Booking cancellation",
      "Seat availability management",
      "Centralized error handling",
    ],

    implementation: [
      {
        title: "Authentication & Authorization",
        description:
          "JWT-based authentication protects private endpoints, while role-based authorization separates attendee and organizer permissions.",
        points: [
          "JWT authentication",
          "Attendee and organizer roles",
          "Protected API endpoints",
          "Role and ownership checks",
        ],
      },
      {
        title: "Layered Backend Architecture",
        description:
          "The application separates HTTP handling, business logic, and database access into dedicated layers.",
        points: [
          "Route layer",
          "Controller layer",
          "Service layer",
          "Repository layer",
        ],
      },
      {
        title: "Database Access",
        description:
          "PostgreSQL is accessed through node-postgres. SQL queries are handled in the repository layer using parameterized queries.",
        points: [
          "PostgreSQL persistence",
          "Parameterized SQL",
          "Repository-based database access",
        ],
      },
      {
        title: "Booking Transactions",
        description:
          "Booking and cancellation operations use PostgreSQL transactions and row-level locking to protect seat inventory during concurrent operations.",
        points: [
          "BEGIN / COMMIT / ROLLBACK",
          "SELECT FOR UPDATE",
          "Seat availability updates",
          "Booking cancellation and seat restoration",
        ],
      },
      {
        title: "Error Handling",
        description:
          "A centralized error handler and custom application error structure provide consistent API error responses.",
        points: [
          "Custom AppError",
          "Centralized error handling",
          "Standard HTTP status codes",
        ],
      },
    ],

    challenges: [
      {
        title: "Concurrent Ticket Booking",
        description:
          "Multiple booking requests can compete for the same event seat inventory.",
        points: [
          "Use database transactions",
          "Apply row-level locking",
          "Update inventory within the transaction",
        ],
      },
      {
        title: "Booking Cancellation Consistency",
        description:
          "Cancellation must validate booking ownership and status before restoring previously booked seats.",
        points: [
          "Verify booking ownership",
          "Check booking status",
          "Restore seats transactionally",
        ],
      },
      {
        title: "Access Control",
        description:
          "Different users must only perform operations permitted by their roles and resource ownership.",
        points: [
          "JWT authentication",
          "Role-based authorization",
          "Resource ownership validation",
        ],
      },
    ],

    visuals: [
      {
        type: "screenshot",
        src: "/assets/projects/eventhive/project_overview.png",
        alt: "EventHive project overview",
        caption: "EventHive — Project Overview",
      },
      {
        type: "diagram",
        src: "/assets/projects/eventhive/ERD.png",
        alt: "EventHive database entity relationship diagram",
        caption: "Database Design — Entity Relationship Diagram",
      },
    ],

    learningOutcomes: [
      "Building modular REST API architecture",
      "Separating business logic from database access",
      "Implementing JWT authentication and role-based access",
      "Using parameterized SQL with PostgreSQL",
      "Managing transactions and concurrent inventory updates",
      "Handling API errors consistently",
    ],

    githubUrl: "https://github.com/Ashaduzzaman099/eventhive",
  },

  "stock-management": {
    overview:
      "A business inventory management system built using Google Apps Script and Google Sheets to support product and stock operations.",

    problemStatement:
      "Inventory operations require organized product records and a reliable way to track stock movements and current quantities.",

    objective:
      "Support product management, stock transaction recording, and current stock tracking through a spreadsheet-based business tool.",

    technologies: ["Google Apps Script", "Google Sheets", "JavaScript"],

    coreFeatures: [
      "Product management",
      "Stock transactions",
      "Current stock tracking",
    ],

    implementation: [
      {
        title: "Product Management",
        description:
          "Provides product-related management within the inventory workflow.",
        points: ["Product management"],
      },
      {
        title: "Stock Transactions",
        description:
          "Records stock transactions to support inventory movement tracking.",
        points: ["Stock transaction records"],
      },
      {
        title: "Current Stock",
        description:
          "Tracks current stock quantities through the spreadsheet-based system.",
        points: ["Current stock tracking"],
      },
    ],

    visuals: [
      {
        type: "screenshot",
        src: "/assets/projects/stock-management/dashboard.png",
        alt: "Stock Management Dashboard",
        caption: "Inventory Dashboard",
      },
      {
        type: "screenshot",
        src: "/assets/projects/stock-management/products.png",
        alt: "Stock Management Product List",
        caption: "Product Management",
      },
      {
        type: "screenshot",
        src: "/assets/projects/stock-management/current-stock.png",
        alt: "Current Stock Overview",
        caption: "Current Stock Tracking",
      },
      {
        type: "screenshot",
        src: "/assets/projects/stock-management/transactions.png",
        alt: "Stock Transactions",
        caption: "Stock Transactions",
      },
    ],

    learningOutcomes: [
      "Using Google Apps Script for business automation",
      "Working with spreadsheet-based data management",
      "Translating inventory workflows into software features",
    ],
  },

  "invoice-generator": {
    overview:
      "An internal business productivity tool developed to support invoice-related operational work.",

    objective:
      "Support invoice-related work through an internal productivity tool.",

    technologies: [],

    coreFeatures: [],

    visuals: [
      {
        type: "screenshot",
        src: "/assets/projects/invoice-generator/invoice-form.png",
        alt: "Invoice Generator Form",
        caption: "Invoice Creation Form",
      },
      {
        type: "screenshot",
        src: "/assets/projects/invoice-generator/invoice-preview.png",
        alt: "Invoice Generator Preview",
        caption: "Invoice Preview",
      },
      {
        type: "screenshot",
        src: "/assets/projects/invoice-generator/final-invoice.png",
        alt: "Generated Final Invoice",
        caption: "Final Invoice Output",
      },
    ],

    learningOutcomes: [],
  },
};
