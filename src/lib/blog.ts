
import { blogs } from "@/data/blogs";
import type { BlogPost } from "@/types/blog";

const WORDS_PER_MINUTE = 200;

export function getPublishedBlogs(): BlogPost[] {
  return blogs
    .filter((blog) => blog.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    );
}

export function getBlogBySlug(
  slug: string
): BlogPost | undefined {
  return getPublishedBlogs().find(
    (blog) => blog.slug === slug
  );
}

export function getFeaturedBlogs(): BlogPost[] {
  return getPublishedBlogs().filter(
    (blog) => blog.featured
  );
}

export function getReadingTime(
  blog: BlogPost
): number {
  const content = blog.content
    .map((block) => {
      if (block.type === "list") {
        return block.items.join(" ");
      }

      if (block.type === "code") {
        return block.code;
      }

      return block.text;
    })
    .join(" ");

  const wordCount = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(
    1,
    Math.ceil(wordCount / WORDS_PER_MINUTE)
  );
}


export function getRelatedBlogs(
  blog: BlogPost,
  limit = 3
): BlogPost[] {
  const publishedBlogs = getPublishedBlogs();

  // 1. Manually selected related articles get priority.
  const manuallySelected = (blog.relatedArticleSlugs ?? [])
    .map((slug) =>
      publishedBlogs.find((item) => item.slug === slug)
    )
    .filter((item): item is BlogPost => Boolean(item))
    .filter((item) => item.slug !== blog.slug);

  const selectedSlugs = new Set(
    manuallySelected.map((item) => item.slug)
  );

  // 2. Find other articles using category and tag similarity.
  const recommended = publishedBlogs
    .filter(
      (item) =>
        item.slug !== blog.slug &&
        !selectedSlugs.has(item.slug)
    )
    .map((item) => {
      let score = 0;

      if (item.category.slug === blog.category.slug) {
        score += 2;
      }

      const sharedTags = item.tags.filter((tag) =>
        blog.tags.some(
          (currentTag) =>
            currentTag.toLowerCase() === tag.toLowerCase()
        )
      );

      score += sharedTags.length;

      return { blog: item, score };
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.blog.publishedAt).getTime() -
          new Date(a.blog.publishedAt).getTime()
    )
    .map((item) => item.blog);

  // 3. Combine manual and automatically recommended articles.
  return [...manuallySelected, ...recommended].slice(0, limit);
}

export function slugifyBlogLabel(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getBlogCategories() {
  const categoryMap = new Map<
    string,
    { name: string; slug: string }
  >();

  getPublishedBlogs().forEach((blog) => {
    categoryMap.set(blog.category.slug, blog.category);
  });

  return Array.from(categoryMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

export function getBlogTags(): string[] {
  const tags = new Map<string, string>();

  getPublishedBlogs().forEach((blog) => {
    blog.tags.forEach((tag) => {
      tags.set(slugifyBlogLabel(tag), tag);
    });
  });

  return Array.from(tags.values()).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getFilteredBlogs({
  category,
  tag,
}: {
  category?: string;
  tag?: string;
}): BlogPost[] {
  return getPublishedBlogs().filter((blog) => {
    const matchesCategory =
      !category || blog.category.slug === category;

    const matchesTag =
      !tag ||
      blog.tags.some(
        (blogTag) => slugifyBlogLabel(blogTag) === tag
      );

    return matchesCategory && matchesTag;
  });
}