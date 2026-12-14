
"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About", id: "profile" },
  { label: "Arsenal", id: "technical-arsenal" },
  { label: "Operations", id: "professional-operations" },
  { label: "Projects", id: "projects" },
  { label: "Lab", id: "engineering-lab" },
  { label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Derive active section for project routes.
  const currentActiveSection =
    pathname.startsWith("/projects")
      ? "projects"
      : pathname === "/"
        ? activeSection
        : "";

  // Observe homepage sections.
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(
        (section): section is HTMLElement => section !== null
      );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Handle Escape key for mobile navigation.
  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const navLinkClass = (id: string) =>
    cn(
      "text-sm font-medium transition-colors duration-200",
      currentActiveSection === id
        ? "text-primary"
        : "text-muted-foreground hover:text-foreground"
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          aria-label="Ashik Dev - Homepage"
          className="group inline-flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            A.
          </span>

          <span className="text-lg font-bold tracking-tight text-foreground">
            ASHIK<span className="text-primary">.DEV</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className={navLinkClass(item.id)}
              aria-current={
                currentActiveSection === item.id
                  ? "location"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Resume CTA */}
        <div className="hidden lg:block">
          <Link
            href="/assets/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            title="View Resume"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={
            isOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-4 py-5 sm:px-6 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setIsOpen(false)}
                aria-current={
                  currentActiveSection === item.id
                    ? "location"
                    : undefined
                }
                className={cn(
                  "rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-secondary",
                  currentActiveSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              disabled
              className="mt-3 inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground opacity-60"
            >
              Resume Coming Soon
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
