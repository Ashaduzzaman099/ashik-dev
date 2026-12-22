
import { Container } from "@/components/shared/container";
import type { ProjectCaseStudy as ProjectCaseStudyData } from "@/data/project-case-studies";
import type { Project } from "@/data/projects";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers3,
  Lightbulb,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type ProjectCaseStudyProps = {
  project: Project;
  caseStudy: ProjectCaseStudyData;
};

export default function ProjectCaseStudy({
  project,
  caseStudy,
}: ProjectCaseStudyProps) {
  return (
    <main className="min-h-screen bg-background py-16 sm:py-24">
      <Container size="xl">
        {/* Navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Projects
        </Link>

        {/* Hero */}
        <header className="mt-12 max-w-4xl">
          <p className="text-sm font-medium tracking-[0.18em] text-primary">
            {project.category.toUpperCase()}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg text-muted-foreground">
            {project.subtitle}
          </p>

          <p className="mt-7 text-base leading-8 text-muted-foreground">
            {caseStudy.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {caseStudy.githubUrl && (
              <a
                href={caseStudy.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
              >
                <GitBranch size={17} aria-hidden="true" />
                View Repository
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            {caseStudy.demoUrl && (
              <a
                href={caseStudy.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm text-foreground transition-colors hover:border-primary/40"
              >
                Live Demo
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Project Overview */}
        {(caseStudy.problemStatement || caseStudy.objective) && (
          <section className="mt-20 grid gap-5 md:grid-cols-2">
            {caseStudy.problemStatement && (
              <article className="rounded-2xl border border-border bg-card p-7">
                <Target className="text-primary" size={24} aria-hidden="true" />

                <h2 className="mt-5 text-xl font-semibold text-card-foreground">
                  Problem Statement
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {caseStudy.problemStatement}
                </p>
              </article>
            )}

            {caseStudy.objective && (
              <article className="rounded-2xl border border-border bg-card p-7">
                <Lightbulb className="text-primary" size={24} aria-hidden="true" />

                <h2 className="mt-5 text-xl font-semibold text-card-foreground">
                  Project Objective
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {caseStudy.objective}
                </p>
              </article>
            )}
          </section>
        )}

        {/* Architecture */}
        {caseStudy.architecture && (
          <section className="mt-16 rounded-2xl border border-border bg-card p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Layers3 className="text-primary" size={23} aria-hidden="true" />
              <h2 className="text-2xl font-semibold text-card-foreground">
                System Architecture
              </h2>
            </div>

            <p className="mt-5 max-w-4xl text-sm leading-8 text-muted-foreground">
              {caseStudy.architecture}
            </p>
          </section>
        )}

        {/* Technology Stack */}
        {caseStudy.technologies.length > 0 && (
          <section className="mt-16 border-y border-border py-9">
            <div className="flex items-center gap-3">
              <Code2 className="text-primary" size={22} aria-hidden="true" />
              <h2 className="text-2xl font-semibold text-foreground">
                Technology Stack
              </h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {caseStudy.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Core Features */}
        {caseStudy.coreFeatures.length > 0 && (
          <section className="mt-16">
            <p className="text-xs font-medium tracking-[0.18em] text-primary">
              CAPABILITIES
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
              Core Features
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudy.coreFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-primary"
                    size={18}
                    aria-hidden="true"
                  />

                  <span className="text-sm leading-6 text-card-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Implementation */}
        {caseStudy.implementation &&
          caseStudy.implementation.length > 0 && (
            <section className="mt-20">
              <p className="text-xs font-medium tracking-[0.18em] text-primary">
                ENGINEERING DETAILS
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                Technical Implementation
              </h2>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {caseStudy.implementation.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-border bg-card p-7"
                  >
                    <span className="text-xs font-medium text-primary">
                      MODULE / {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-5 text-xl font-semibold text-card-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-card-foreground"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

        {/* Challenges & Solutions */}
        {caseStudy.challenges &&
          caseStudy.challenges.length > 0 && (
            <section className="mt-20">
              <p className="text-xs font-medium tracking-[0.18em] text-primary">
                PROBLEM SOLVING
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                Challenges & Solutions
              </h2>

              <div className="mt-8 space-y-5">
                {caseStudy.challenges.map((challenge) => (
                  <article
                    key={challenge.title}
                    className="rounded-2xl border border-border bg-card p-7"
                  >
                    <h3 className="text-lg font-semibold text-card-foreground">
                      {challenge.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {challenge.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {challenge.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-md border border-primary/15 bg-primary/5 px-3 py-2 text-xs text-primary"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}


        {/* Visuals */}
        {caseStudy.visuals && caseStudy.visuals.length > 0 && (
          <section className="mt-20">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-primary">
                PROJECT GALLERY
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">
                Project Visuals
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                A closer look at the project interface, system design, and
                implementation.
              </p>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {caseStudy.visuals.map((visual) => (
                <figure key={visual.src} className="group min-w-0">
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-border bg-card p-2 transition-all duration-300 hover:border-primary/40 ${visual.type === "diagram"
                        ? "md:col-span-2"
                        : ""
                      }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-xl bg-background ${visual.type === "diagram"
                          ? "min-h-[260px]"
                          : "min-h-[220px]"
                        }`}
                    >
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        width={1600}
                        height={1000}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] ${visual.type === "diagram"
                            ? "object-contain"
                            : "object-contain"
                          }`}
                      />
                    </div>
                  </div>

                  {visual.caption && (
                    <figcaption className="mt-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {visual.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}


        {/* Learning Outcomes */}
        {caseStudy.learningOutcomes &&
          caseStudy.learningOutcomes.length > 0 && (
            <section className="mt-20 rounded-2xl border border-primary/15 bg-card p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <BookOpen className="text-primary" size={23} aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-card-foreground">
                  Learning Outcomes
                </h2>
              </div>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {caseStudy.learningOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-sm leading-7 text-card-foreground"
                  >
                    <CheckCircle2
                      className="mt-1 shrink-0 text-primary"
                      size={17}
                      aria-hidden="true"
                    />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>
          )}

        {/* Footer Navigation */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Explore More Projects
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Discuss a Project
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </footer>
      </Container>
    </main>
  );
}
