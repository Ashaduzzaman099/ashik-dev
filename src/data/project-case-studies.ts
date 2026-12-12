export type ProjectCaseStudy = {
  overview: string;
  technologies: string[];
  sections: {
    title: string;
    description: string;
    points: string[];
  }[];
};

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  eventhive: {
    overview:
      "EventHive is an event and ticket booking platform focused on backend API development. It brings together authentication, role-based access, event management, and booking workflows.",
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL"],
    sections: [
      {
        title: "Authentication & Authorization",
        description:
          "Implemented authentication and role-based authorization for protected API access.",
        points: ["Authentication", "Role-based authorization"],
      },
      {
        title: "Event Management",
        description:
          "Implemented backend functionality for managing event-related operations.",
        points: ["Event management"],
      },
      {
        title: "Booking Workflow",
        description:
          "Implemented booking creation and cancellation with database transaction support.",
        points: ["Booking", "Booking cancellation", "Database transactions"],
      },
      {
        title: "Reliability",
        description:
          "Included error handling as part of the backend API implementation.",
        points: ["Error handling"],
      },
    ],
  },

  "stock-management": {
    overview:
      "A business inventory management system built using Google Apps Script and Google Sheets to support product and stock operations.",
    technologies: ["Google Apps Script", "Google Sheets", "JavaScript"],
    sections: [
      {
        title: "Product Management",
        description:
          "Supports product-related management within the inventory workflow.",
        points: ["Product management"],
      },
      {
        title: "Stock Transactions",
        description:
          "Uses stock transaction records to support inventory movement tracking.",
        points: ["Stock transactions"],
      },
      {
        title: "Current Stock",
        description:
          "Maintains current stock tracking based on inventory records.",
        points: ["Current stock tracking"],
      },
    ],
  },

  "invoice-generator": {
    overview:
      "An internal business productivity tool developed to support invoice-related operational work.",
    technologies: [],
    sections: [
      {
        title: "Internal Business Tool",
        description:
          "Created as an internal productivity solution for invoice-related work.",
        points: ["Invoice-related business productivity"],
      },
    ],
  },
};
