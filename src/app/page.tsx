import Link from "next/link";

export default function Home() {
  return (
    <main className="container-shell flex min-h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border py-6">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight"
          aria-label="ASHIK.DEV home"
        >
          ASHIK<span className="text-primary">.</span>DEV
        </Link>

        <span className="hidden text-xs font-medium tracking-[0.15em] text-muted-foreground sm:block">
          SOFTWARE ENGINEERING PORTFOLIO
        </span>

        <span className="text-xs text-muted-foreground sm:hidden">
          PORTFOLIO
        </span>
      </header>

      {/* Initial Hero Scaffold */}
      <section className="flex flex-1 flex-col justify-center py-24 sm:py-32">
        <p className="mb-6 text-sm font-medium tracking-[0.2em] text-primary">
          ENGINEERING / AUTOMATION / SYSTEMS
        </p>

        <h1 className="max-w-4xl text-balance font-heading text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Building practical
          <span className="text-primary"> digital solutions.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          I&apos;m Md. Ashaduzzaman Ashik, a Computer Science and
          Engineering graduate interested in software development,
          backend engineering, and business automation.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-secondary-foreground">
            Full-Stack Development
          </span>

          <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-secondary-foreground">
            Backend Engineering
          </span>

          <span className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-secondary-foreground">
            Business Automation
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <p className="text-xs text-muted-foreground">
          © 2026 ASHIK.DEV. Built with Next.js
          and TypeScript.
        </p>
      </footer>
    </main>
  );
}
