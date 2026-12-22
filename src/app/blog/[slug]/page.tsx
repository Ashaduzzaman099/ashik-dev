
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
} from "lucide-react";

import { BlogContent } from "@/components/blog/blog-content";
import { BlogCard } from "@/components/blog/blog-card";

import {
  getBlogBySlug,
  getPublishedBlogs,
  getReadingTime,
  getRelatedBlogs,
} from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPublishedBlogs().map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    keywords: blog.tags,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt ?? blog.publishedAt,
      tags: blog.tags,
      images: blog.coverImage ? [blog.coverImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: blog.coverImage ? [blog.coverImage] : [],
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const readingTime = getReadingTime(blog);
  const relatedBlogs = getRelatedBlogs(blog, 3);

  return (
    <main className="min-h-screen">
      {/* Article Header */}
      <section className="border-b border-border bg-background">
        <div className="container-shell py-14 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to blog
            </Link>

            <div className="mt-10">
              <Link
                href={`/blog?category=${blog.category.slug}`}
                className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
              >
                {blog.category.name}
              </Link>

              <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {blog.title}
              </h1>

              <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
                {blog.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={blog.publishedAt}>
                    {formatDate(blog.publishedAt)}
                  </time>
                </span>

                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} aria-hidden="true" />
                  {readingTime} min read
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="container-shell py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <article>
            <BlogContent content={blog.content} />
          </article>

          {/* Article Footer */}
          <div className="mt-16 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">
              Enjoyed this article? Explore more engineering
              insights on ASHIK.DEV.
            </p>

            <Link
              href="/blog"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Explore all articles
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="border-t border-border bg-muted/30">
          <div className="container-shell py-16 sm:py-20">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Keep Exploring
              </p>

              <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Related Articles
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedBlogs.map((relatedBlog) => (
                <BlogCard
                  key={relatedBlog.id}
                  blog={relatedBlog}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
