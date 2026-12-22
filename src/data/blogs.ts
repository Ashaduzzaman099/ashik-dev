
import type { BlogPost } from "@/types/blog";

export const blogs: BlogPost[] = [
  {
    id: "blog-001",
    title: "Understanding Primary and Foreign Keys in PostgreSQL",
    slug: "understanding-primary-and-foreign-keys",
    excerpt:
      "Learn how primary keys and foreign keys maintain data integrity and define relationships between relational database tables.",
    category: {
      name: "Database",
      slug: "database",
    },
    tags: ["PostgreSQL", "SQL", "Database Design"],
    publishedAt: "2026-12-20",
    featured: true,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "Relational databases organize information into tables. Keys help identify records and establish relationships between those tables.",
      },
      {
        type: "heading",
        level: 2,
        text: "What is a Primary Key?",
      },
      {
        type: "paragraph",
        text:
          "A primary key is a column or combination of columns that uniquely identifies each row in a table. It cannot contain duplicate or NULL values.",
      },
      {
        type: "code",
        language: "sql",
        code: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);`,
      },
      {
        type: "heading",
        level: 2,
        text: "What is a Foreign Key?",
      },
      {
        type: "paragraph",
        text:
          "A foreign key references a primary key or another unique key in a related table. It helps maintain referential integrity.",
      },
      {
        type: "code",
        language: "sql",
        code: `CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id)
);`,
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text:
          "Primary keys identify records, while foreign keys connect related records. Together, they provide a foundation for reliable relational database design.",
      },
    ],
    relatedArticleSlugs: [
      "understanding-sql-joins",
      "designing-rest-api-structure",
    ],
  },

  {
    id: "blog-002",
    title: "Understanding SQL Joins with Practical Examples",
    slug: "understanding-sql-joins",
    excerpt:
      "Explore how INNER JOIN and LEFT JOIN combine information from related database tables.",
    category: {
      name: "Database",
      slug: "database",
    },
    tags: ["SQL", "PostgreSQL", "Backend"],
    publishedAt: "2026-12-19",
    featured: false,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "SQL JOIN operations allow us to retrieve related information from multiple tables using matching columns.",
      },
      {
        type: "heading",
        level: 2,
        text: "INNER JOIN",
      },
      {
        type: "paragraph",
        text:
          "INNER JOIN returns records that have matching values in both tables.",
      },
      {
        type: "code",
        language: "sql",
        code: `SELECT
  users.name,
  bookings.id
FROM users
INNER JOIN bookings
  ON users.id = bookings.user_id;`,
      },
      {
        type: "heading",
        level: 2,
        text: "LEFT JOIN",
      },
      {
        type: "paragraph",
        text:
          "LEFT JOIN returns every record from the left table and matching records from the right table. If no match exists, right-side columns contain NULL.",
      },
      {
        type: "code",
        language: "sql",
        code: `SELECT
  users.name,
  bookings.id
FROM users
LEFT JOIN bookings
  ON users.id = bookings.user_id;`,
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text:
          "Choosing the correct JOIN depends on whether you need only matching records or all records from one side of a relationship.",
      },
    ],
    relatedArticleSlugs: [
      "understanding-primary-and-foreign-keys",
    ],
  },

  {
    id: "blog-003",
    title: "Designing a Clean REST API Structure with Express.js",
    slug: "designing-rest-api-structure",
    excerpt:
      "Understand how route, controller, service and repository layers help organize an Express.js backend application.",
    category: {
      name: "Backend Development",
      slug: "backend-development",
    },
    tags: ["Node.js", "Express.js", "REST API"],
    publishedAt: "2026-12-18",
    featured: false,
    status: "published",
    content: [
      {
        type: "paragraph",
        text:
          "A well-organized backend makes application logic easier to maintain, test and extend.",
      },
      {
        type: "heading",
        level: 2,
        text: "Route Layer",
      },
      {
        type: "paragraph",
        text:
          "Routes define API endpoints and connect incoming requests to their appropriate controllers.",
      },
      {
        type: "heading",
        level: 2,
        text: "Controller Layer",
      },
      {
        type: "paragraph",
        text:
          "Controllers handle HTTP requests and responses. They delegate business operations to service functions.",
      },
      {
        type: "heading",
        level: 2,
        text: "Service and Repository Layers",
      },
      {
        type: "paragraph",
        text:
          "Services contain business logic, while repositories handle data access and database operations.",
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text:
          "Separating responsibilities across layers helps create a more maintainable backend architecture.",
      },
    ],
    relatedArticleSlugs: [
      "understanding-primary-and-foreign-keys",
    ],
  },
];
