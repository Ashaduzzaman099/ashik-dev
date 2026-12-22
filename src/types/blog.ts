
export type BlogCategory = {
  name: string;
  slug: string;
};

export type BlogContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      level: 2 | 3;
      text: string;
    }
  | {
      type: "list";
      items: string[];
      ordered?: boolean;
    }
  | {
      type: "code";
      language: string;
      code: string;
    }
  | {
      type: "quote";
      text: string;
    };

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;

  category: BlogCategory;
  tags: string[];

  publishedAt: string;
  updatedAt?: string;

  featured: boolean;
  status: "draft" | "published";

  content: BlogContentBlock[];

  relatedArticleSlugs?: string[];
};
