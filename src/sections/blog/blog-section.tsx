
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BlogCard } from "@/components/blog";
import { Container } from "@/components/shared/container";
import { getPublishedBlogs } from "@/lib/blog";

export function BlogSection() {
  const latestBlogs = getPublishedBlogs().slice(0, 4);

  if (latestBlogs.length === 0) {
    return null;
  }

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Engineering Journal
            </p>

            <h2
              id="blog-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Latest <span className="text-primary">Insights.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Technical notes, practical lessons, and ideas from
              my software engineering journey.
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View all articles
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Latest Blog Posts */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {latestBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
          >
            Explore all articles
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
