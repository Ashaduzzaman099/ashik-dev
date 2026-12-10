
import { Container } from "@/components/shared/container";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/#profile" },
  { label: "Projects", href: "/#projects" },
  { label: "Engineering Lab", href: "/#lab" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="Ashik Dev homepage"
              className="inline-flex items-center gap-2"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                A.
              </span>

              <span className="text-lg font-bold tracking-tight text-foreground">
                ASHIK<span className="text-primary">.DEV</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              Building practical software solutions through
              engineering, automation and problem-solving.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-foreground">
              Explore
            </h2>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* External Profiles */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-foreground">
              Connect
            </h2>

            <p className="text-sm leading-7 text-muted-foreground">
              Interested in discussing software engineering,
              business automation or technical opportunities?
            </p>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Get in touch
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {currentYear} ASHIK.DEV. All rights reserved.
          </p>

          <Link
            href="#top"
            className="inline-flex w-fit items-center gap-2 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
