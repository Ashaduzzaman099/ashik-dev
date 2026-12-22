
"use client";

import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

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
  const { resolvedTheme, setTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const mounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  // Derive active section for project routes.
  const currentActiveSection = pathname.startsWith("/projects")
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
            (a, b) => b.intersectionRatio - a.intersectionRatio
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
          className="group inline-flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          {/* Logo Mark */}
          <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-xl border border-primary/30 bg-[#0B1118] shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md group-hover:shadow-primary/20">
            <Image
              src="/assets/ashik-logo.png"
              alt="ASHIK.DEV Logo"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>

          {/* Brand Typography */}
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
              ASHIK<span className="text-primary">.DEV</span>
            </span>

            <span className="mt-1.5 text-[9px] font-semibold tracking-[0.2em] text-muted-foreground">
              SOFTWARE ENGINEER
            </span>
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

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label={
              mounted
                ? `Switch to ${isDark ? "light" : "dark"} mode`
                : "Change theme"
            }
            title={
              mounted
                ? `Switch to ${isDark ? "light" : "dark"} mode`
                : "Change theme"
            }
            className="relative inline-flex size-10 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70"
          >
            {mounted && isDark ? (
              <Sun
                size={19}
                aria-hidden="true"
                className="animate-in spin-in-90 duration-300"
              />
            ) : (
              <Moon
                size={19}
                aria-hidden="true"
                className={mounted ? "animate-in spin-in-90 duration-300" : ""}
              />
            )}
          </button>

          {/* Resume */}
          <Link
            href="/assets/resume.pdf"
            download="Md-Ashaduzzaman-Ashik-Resume.pdf"
            title="Download Resume"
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

            {/* Mobile Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              disabled={!mounted}
              className="mt-3 inline-flex h-11 items-center justify-between rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary disabled:opacity-70"
            >
              <span className="inline-flex items-center gap-2">
                {mounted && isDark ? (
                  <Sun size={17} className="text-primary" />
                ) : (
                  <Moon size={17} className="text-primary" />
                )}

                {mounted
                  ? `Switch to ${isDark ? "Light" : "Dark"} Mode`
                  : "Change Theme"}
              </span>

              <span className="text-xs text-muted-foreground">
                {mounted ? (isDark ? "Dark" : "Light") : ""}
              </span>
            </button>

            {/* Mobile Resume */}
            <Link
              href="/assets/resume.pdf"
              download="Md-Ashaduzzaman-Ashik-Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Download Resume
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
