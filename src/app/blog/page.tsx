import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { BlogCard } from "@/components/blog";
import {
  getBlogCategories,
  getBlogTags,
  getFeaturedBlogs,
  getFilteredBlogs,
  getPublishedBlogs,
  slugifyBlogLabel,
} from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | ASHIK.DEV",
  description:
    "Technical articles about software engineering, backend development, databases, and practical problem-solving.",
};

const POSTS_PER_PAGE = 6;

type BlogPageProps = {
  searchParams: Promise<{
    category?: string;
    tag?: string;
    page?: string;
  }>;
};

function buildBlogUrl({
  category,
  tag,
  page,
}: {
  category?: string;
  tag?: string;
  page?: number;
}) {
  const params = new URLSearchParams();

  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);
  if (page && page > 1) params.set("page", String(page));

  const query = params.toString();

  return query ? `/blog?${query}` : "/blog";
}

export default async function BlogPage({
  searchParams,
}: BlogPageProps) {
  const params = await searchParams;

  const selectedCategory = params.category || "";
  const selectedTag = params.tag || "";

  const parsedPage = Number.parseInt(params.page || "1", 10);
  const requestedPage =
    Number.isFinite(parsedPage) && parsedPage > 0
      ? parsedPage
      : 1;

  const hasFilters = Boolean(selectedCategory || selectedTag);

  const allPublishedBlogs = getPublishedBlogs();

  const filteredBlogs = hasFilters
    ? getFilteredBlogs({
        category: selectedCategory || undefined,
        tag: selectedTag || undefined,
      })
    : allPublishedBlogs;

  const featuredBlog =
    !hasFilters && requestedPage === 1
      ? getFeaturedBlogs()[0]
      : undefined;

  // The featured article is displayed separately on the default first page.
  const listingBlogs = featuredBlog
    ? filteredBlogs.filter(
        (blog) => blog.slug !== featuredBlog.slug
      )
    : filteredBlogs;

  const totalPages = Math.max(
    1,
    Math.ceil(listingBlogs.length / POSTS_PER_PAGE)
  );

  const currentPage = Math.min(requestedPage, totalPages);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const paginatedBlogs = listingBlogs.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const categories = getBlogCategories();
  const tags = getBlogTags();

  const activeCategory = categories.find(
    (category) => category.slug === selectedCategory
  );

  const activeTag = tags.find(
    (tag) => slugifyBlogLabel(tag) === selectedTag
  );

  const hasResults = filteredBlogs.length > 0;

  return (
    <main className="min-h-screen pb-24 pt-32">
      <div className="container-shell">
        {/* Page heading */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-2 text-xs font-medium text-muted-foreground">
            <BookOpen size={14} aria-hidden="true" />
            Engineering Journal
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Thoughts on{" "}
            <span className="text-primary">Engineering.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Practical notes, technical lessons, and ideas from
            building software and solving real-world problems.
          </p>
        </section>

        {/* Category filters */}
        <section className="mt-16">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-foreground">
              Browse by category
            </h2>

            {hasFilters && (
              <Link
                href="/blog"
                className="text-xs font-medium text-primary transition-colors hover:text-primary/80"
              >
                Clear all filters
              </Link>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                !selectedCategory
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              All articles
            </Link>

            {categories.map((category) => {
              const isActive =
                selectedCategory === category.slug;

              return (
                <Link
                  key={category.slug}
                  href={buildBlogUrl({
                    category: category.slug,
                    tag: selectedTag || undefined,
                  })}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {category.name}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Tag filters */}
        {tags.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              Explore by topic
            </h2>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const tagSlug = slugifyBlogLabel(tag);
                const isActive = selectedTag === tagSlug;

                return (
                  <Link
                    key={tagSlug}
                    href={buildBlogUrl({
                      category: selectedCategory || undefined,
                      tag: isActive ? undefined : tagSlug,
                    })}
                    className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
                      isActive
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    # {tag}
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Active filters */}
        {(activeCategory || activeTag) && (
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>Showing results for:</span>

            {activeCategory && (
              <span className="rounded-md bg-muted px-2.5 py-1 font-medium text-foreground">
                {activeCategory.name}
              </span>
            )}

            {activeTag && (
              <span className="rounded-md bg-muted px-2.5 py-1 font-medium text-foreground">
                #{activeTag}
              </span>
            )}
          </div>
        )}

        {/* Featured article */}
        {featuredBlog && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Featured article
              </h2>

              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                Editor&apos;s pick
              </span>
            </div>

            <BlogCard blog={featuredBlog} />
          </section>
        )}

        {/* Article listing */}
        <section className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {hasFilters ? "Filtered articles" : "Latest articles"}
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1 ? "article" : "articles"} found
              </p>
            </div>

            {totalPages > 1 && (
              <p className="text-xs text-muted-foreground">
                Page {currentPage} of {totalPages}
              </p>
            )}
          </div>

          {!hasResults || paginatedBlogs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
              <BookOpen
                size={32}
                className="mx-auto text-muted-foreground"
                aria-hidden="true"
              />

              <h3 className="mt-5 text-lg font-semibold text-foreground">
                No articles found
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                No published articles match the selected filters.
              </p>

              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                View all articles
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {paginatedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-14 flex flex-wrap items-center justify-center gap-2"
          >
            <Link
              href={buildBlogUrl({
                category: selectedCategory || undefined,
                tag: selectedTag || undefined,
                page: currentPage - 1,
              })}
              aria-disabled={currentPage === 1}
              className={`rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors ${
                currentPage === 1
                  ? "pointer-events-none opacity-40"
                  : "text-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              Previous
            </Link>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((pageNumber) => (
              <Link
                key={pageNumber}
                href={buildBlogUrl({
                  category: selectedCategory || undefined,
                  tag: selectedTag || undefined,
                  page: pageNumber,
                })}
                aria-current={
                  currentPage === pageNumber ? "page" : undefined
                }
                className={`flex size-10 items-center justify-center rounded-lg border text-sm font-medium transition-colors ${
                  currentPage === pageNumber
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {pageNumber}
              </Link>
            ))}

            <Link
              href={buildBlogUrl({
                category: selectedCategory || undefined,
                tag: selectedTag || undefined,
                page: currentPage + 1,
              })}
              aria-disabled={currentPage === totalPages}
              className={`rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors ${
                currentPage === totalPages
                  ? "pointer-events-none opacity-40"
                  : "text-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              Next
            </Link>
          </nav>
        )}
      </div>
    </main>
  );
}