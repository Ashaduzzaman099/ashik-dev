
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

import type { BlogPost } from "@/types/blog";
import { getReadingTime } from "@/lib/blog";

type BlogCardProps = {
  blog: BlogPost;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function BlogCard({ blog }: BlogCardProps) {
  const readingTime = getReadingTime(blog);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      {/* Category and Reading Time */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {blog.category.name}
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock3 size={14} aria-hidden="true" />
          {readingTime} min read
        </span>
      </div>

      {/* Article Content */}
      <div className="mt-6 flex-1">
        <h2 className="text-xl font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
          <Link
            href={`/blog/${blog.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {blog.title}
          </Link>
        </h2>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
          {blog.excerpt}
        </p>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {blog.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <time
          dateTime={blog.publishedAt}
          className="text-xs text-muted-foreground"
        >
          {formatDate(blog.publishedAt)}
        </time>

        <Link
          href={`/blog/${blog.slug}`}
          aria-label={`Read ${blog.title}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all duration-300 hover:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Read article
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
