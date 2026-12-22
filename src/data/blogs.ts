
import type { BlogPost } from "@/types/blog";

export const blogs: BlogPost[] = [
  {
    id: "blog-001",
    title: "Digitizing Manual Business Operations: Lessons from Real-World Experience",
    slug: "digitizing-manual-business-operations",
    excerpt:
      "How I used practical software solutions to simplify manual business operations, reduce repetitive work and improve daily workflows at Universal Crop Care.",
    category: {
      name: "Business Automation",
      slug: "business-automation",
    },
    tags: [
      "Business Automation",
      "Google Sheets",
      "Problem Solving",
      "Process Improvement",
    ],
    publishedAt: "2026-12-20",
    featured: true,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "When I joined Universal Crop Care as a Logistics Officer, I noticed that several daily business operations were being handled manually. From invoice preparation and dealer records to operational calculations, many repetitive tasks required unnecessary time and effort.",
      },
      {
        type: "heading",
        level: 2,
        text: "Identifying the Problems",
      },
      {
        type: "paragraph",
        text:
          "The biggest challenge was not simply managing daily operations. It was managing multiple responsibilities without a dedicated business management system. Repetitive calculations, document preparation and record management made everyday work more complicated.",
      },
      {
        type: "heading",
        level: 2,
        text: "My Approach to Solving Them",
      },
      {
        type: "paragraph",
        text:
          "Instead of accepting the manual workflow, I started building practical internal tools to simplify repetitive tasks. I developed an invoice generation solution and created digital workflows to make operational calculations and document management easier.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Practical Impact",
      },
      {
        type: "paragraph",
        text:
          "These tools helped simplify everyday tasks, reduce repetitive manual work and make information easier to manage. The experience also taught me that software development is not only about writing code; it is about understanding real problems and creating solutions that people can actually use.",
      },
      {
        type: "heading",
        level: 2,
        text: "What I Learned",
      },
      {
        type: "paragraph",
        text:
          "Working closely with business operations helped me understand user requirements, identify workflow problems and build solutions based on practical needs. It strengthened my interest in business automation and software-driven operational improvement.",
      },
    ],
    relatedArticleSlugs: [
      "building-stock-management-with-google-apps-script",
      "beyond-the-job-title-my-journey",
    ],
  },

  {
    id: "blog-002",
    title: "Building a Stock Management System with Google Apps Script",
    slug: "building-stock-management-with-google-apps-script",
    excerpt:
      "How I organized product records, stock transactions and current inventory tracking using Google Sheets and Google Apps Script.",
    category: {
      name: "Business Automation",
      slug: "business-automation",
    },
    tags: [
      "Google Apps Script",
      "Inventory Management",
      "Automation",
      "JavaScript",
    ],
    publishedAt: "2026-12-21",
    featured: false,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "Managing inventory requires accurate records of incoming and outgoing products. In a business environment where stock information is maintained manually, tracking product movement and identifying current stock can become difficult.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Problem",
      },
      {
        type: "paragraph",
        text:
          "At Universal Crop Care, I needed a more organized way to maintain product information, stock transactions and available inventory. Keeping everything in separate manual records made it harder to maintain a consistent overview.",
      },
      {
        type: "heading",
        level: 2,
        text: "Designing the Solution",
      },
      {
        type: "paragraph",
        text:
          "I developed a lightweight stock management solution using Google Sheets and Google Apps Script. Rather than introducing a completely new software platform, I used tools that were already accessible to the business.",
      },
      {
        type: "heading",
        level: 2,
        text: "System Structure",
      },
      {
        type: "paragraph",
        text:
          "The system is organized into three main sheets: Products for product information, Stock_Transactions for recording stock movements, and Current_Stock for maintaining an overview of inventory.",
      },
      {
        type: "code",
        language: "text",
        code: `Stock Management
|
|-- Products
|   |-- Product ID
|   |-- Product Name
|   |-- Pack Size
|
|-- Stock_Transactions
|   |-- Date
|   |-- Reference Number
|   |-- Transaction Type
|   |-- Product ID
|   |-- Quantity
|
|-- Current_Stock
    |-- Product Information
    |-- Available Quantity`,
      },
      {
        type: "heading",
        level: 2,
        text: "Why This Approach?",
      },
      {
        type: "paragraph",
        text:
          "The main goal was to create a practical and maintainable solution without adding unnecessary infrastructure or software costs. Google Apps Script made it possible to introduce automation while keeping the workflow familiar.",
      },
      {
        type: "heading",
        level: 2,
        text: "Key Takeaway",
      },
      {
        type: "paragraph",
        text:
          "A useful business solution does not always need a complicated technology stack. Sometimes, understanding the workflow and choosing the right tools can make a meaningful difference.",
      },
    ],
    relatedArticleSlugs: [
      "digitizing-manual-business-operations",
      "building-a-digital-healthcare-service-platform",
    ],
  },

  {
    id: "blog-003",
    title: "Building a Digital Healthcare Service Platform: An Academic Project",
    slug: "building-a-digital-healthcare-service-platform",
    excerpt:
      "The story behind my Online Medical Sheba project, an academic initiative that earned recognition and an award from my university.",
    category: {
      name: "Project Experience",
      slug: "project-experience",
    },
    tags: [
      "Academic Project",
      "Healthcare Technology",
      "Problem Solving",
      "Web Development",
    ],
    publishedAt: "2026-12-25",
    featured: false,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "Technology becomes meaningful when it addresses problems that affect people's everyday lives. During my academic journey in Computer Science and Engineering, I worked on an academic project called Online Medical Sheba.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Project Idea",
      },
      {
        type: "paragraph",
        text:
          "Online Medical Sheba was developed as part of my IDP academic project. The project focused on the idea of using a digital platform to make healthcare-related services more accessible.",
      },
      {
        type: "heading",
        level: 2,
        text: "Learning Through Development",
      },
      {
        type: "paragraph",
        text:
          "Working on this project gave me an opportunity to apply my academic knowledge to a practical software development initiative. It also helped me understand the importance of identifying user needs before developing a solution.",
      },
      {
        type: "heading",
        level: 2,
        text: "Recognition",
      },
      {
        type: "paragraph",
        text:
          "The project received an award from my university. For me, this recognition was an important milestone and encouragement to continue developing technology-based solutions.",
      },
      {
        type: "heading",
        level: 2,
        text: "Looking Back",
      },
      {
        type: "paragraph",
        text:
          "This experience strengthened my interest in building practical applications and reminded me that successful development starts with understanding the problem.",
      },
    ],
    relatedArticleSlugs: [
      "digitizing-manual-business-operations",
      "beyond-the-job-title-my-journey",
    ],
  },

  {
    id: "blog-004",
    title: "Beyond the Job Title: My Journey from Operations to Technology",
    slug: "beyond-the-job-title-my-journey",
    excerpt:
      "A personal reflection on working in business operations, solving practical problems and continuing to grow as a technology professional.",
    category: {
      name: "Personal Journey",
      slug: "personal-journey",
    },
    tags: [
      "Career Journey",
      "Problem Solving",
      "Technology",
      "Professional Growth",
    ],
    publishedAt: "2026-12-28",
    featured: false,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "My professional journey has taught me that a job title does not define the full range of skills a person can develop. Working in business operations while having an academic background in Computer Science and Engineering has given me a different perspective on technology and problem-solving.",
      },
      {
        type: "heading",
        level: 2,
        text: "Learning Beyond My Job Description",
      },
      {
        type: "paragraph",
        text:
          "My responsibilities in logistics introduced me to real business challenges, including documentation, inventory management, operational calculations and record keeping. Instead of looking at these tasks only as administrative responsibilities, I started thinking about how technology could make them easier.",
      },
      {
        type: "heading",
        level: 2,
        text: "Turning Problems into Opportunities",
      },
      {
        type: "paragraph",
        text:
          "I began creating small internal tools to reduce repetitive work and improve operational workflows. These experiences helped me connect my technical education with actual business requirements.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Developer Mindset",
      },
      {
        type: "paragraph",
        text:
          "I believe being a developer is not only about knowing programming languages or frameworks. It is also about observing problems, understanding users, thinking logically and building solutions that provide practical value.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Comes Next",
      },
      {
        type: "paragraph",
        text:
          "I am continuing to strengthen my software development skills and explore opportunities where I can combine business understanding with technology. My goal is to grow into a professional who can contribute to both technical development and real-world problem solving.",
      },
      {
        type: "heading",
        level: 2,
        text: "A Personal Belief",
      },
      {
        type: "paragraph",
        text:
          "Sometimes the best learning opportunities come from problems that were never part of the original job description. I choose to see those challenges as opportunities to learn, build and improve.",
      },
    ],
    relatedArticleSlugs: [
      "digitizing-manual-business-operations",
      "building-stock-management-with-google-apps-script",
    ],
  },
];
