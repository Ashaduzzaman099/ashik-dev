
import { Container } from "@/components/shared/container";
import type { ProjectCaseStudy } from "@/data/project-case-studies";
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
import Image from 'next/image';
import Link from "next/link";

type ProjectCaseStudyProps = {
  project: Project;
  caseStudy: ProjectCaseStudy;
};

export default function ProjectCaseStudy({
  project,
  caseStudy,
}: ProjectCaseStudyProps) {
  return (
    <main className="min-h-screen bg-[#0B1118] py-16 sm:py-24">
      <Container size="xl">
        {/* Navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[#A0ACB8] transition-colors hover:text-[#40D99A]"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* Hero */}
        <header className="mt-12 max-w-4xl">
          <p className="text-sm font-medium tracking-[0.18em] text-[#40D99A]">
            {project.category.toUpperCase()}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#F4F7FA] sm:text-6xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg text-[#A0ACB8]">
            {project.subtitle}
          </p>

          <p className="mt-7 text-base leading-8 text-[#A0ACB8]">
            {caseStudy.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {caseStudy.githubUrl && (
              <a
                href={caseStudy.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#40D99A] px-5 py-3 text-sm font-semibold text-[#0B1118] transition-colors hover:bg-[#65E6B0]"
              >
                <GitBranch size={17} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            )}

            {caseStudy.demoUrl && (
              <a
                href={caseStudy.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm text-[#F4F7FA] hover:border-[#40D99A]/40"
              >
                Live Demo
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </header>

        {/* Project Overview */}
        {(caseStudy.problemStatement || caseStudy.objective) && (
          <section className="mt-20 grid gap-5 md:grid-cols-2">
            {caseStudy.problemStatement && (
              <article className="rounded-2xl border border-white/10 bg-[#111C26] p-7">
                <Target className="text-[#40D99A]" size={24} />

                <h2 className="mt-5 text-xl font-semibold text-[#F4F7FA]">
                  Problem Statement
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#A0ACB8]">
                  {caseStudy.problemStatement}
                </p>
              </article>
            )}

            {caseStudy.objective && (
              <article className="rounded-2xl border border-white/10 bg-[#111C26] p-7">
                <Lightbulb className="text-[#40D99A]" size={24} />

                <h2 className="mt-5 text-xl font-semibold text-[#F4F7FA]">
                  Project Objective
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#A0ACB8]">
                  {caseStudy.objective}
                </p>
              </article>
            )}
          </section>
        )}

        {/* Architecture */}
        {caseStudy.architecture && (
          <section className="mt-16 rounded-2xl border border-white/10 bg-[#111C26] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Layers3 className="text-[#40D99A]" size={23} />
              <h2 className="text-2xl font-semibold text-[#F4F7FA]">
                System Architecture
              </h2>
            </div>

            <p className="mt-5 max-w-4xl text-sm leading-8 text-[#A0ACB8]">
              {caseStudy.architecture}
            </p>
          </section>
        )}

        {/* Technology Stack */}
        {caseStudy.technologies.length > 0 && (
          <section className="mt-16 border-y border-white/10 py-9">
            <div className="flex items-center gap-3">
              <Code2 className="text-[#40D99A]" size={22} />
              <h2 className="text-2xl font-semibold text-[#F4F7FA]">
                Technology Stack
              </h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {caseStudy.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-[#111C26] px-4 py-2.5 text-sm text-[#F4F7FA]"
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
            <p className="text-xs font-medium tracking-[0.18em] text-[#40D99A]">
              CAPABILITIES
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
              Core Features
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudy.coreFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#111C26] p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-[#40D99A]"
                    size={18}
                  />

                  <span className="text-sm leading-6 text-[#C4CDD5]">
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
              <p className="text-xs font-medium tracking-[0.18em] text-[#40D99A]">
                ENGINEERING DETAILS
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
                Technical Implementation
              </h2>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {caseStudy.implementation.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#111C26] p-7"
                  >
                    <span className="text-xs font-medium text-[#40D99A]">
                      MODULE / {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-5 text-xl font-semibold text-[#F4F7FA]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#A0ACB8]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-[#C4CDD5]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#40D99A]" />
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
              <p className="text-xs font-medium tracking-[0.18em] text-[#40D99A]">
                PROBLEM SOLVING
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
                Challenges & Solutions
              </h2>

              <div className="mt-8 space-y-5">
                {caseStudy.challenges.map((challenge) => (
                  <article
                    key={challenge.title}
                    className="rounded-2xl border border-white/10 bg-[#111C26] p-7"
                  >
                    <h3 className="text-lg font-semibold text-[#F4F7FA]">
                      {challenge.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#A0ACB8]">
                      {challenge.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {challenge.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-md border border-[#40D99A]/15 bg-[#40D99A]/5 px-3 py-2 text-xs text-[#40D99A]"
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
            <h2 className="text-2xl font-semibold text-[#F4F7FA]">
              Project Visuals
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {caseStudy.visuals.map((visual) => (
                <figure key={visual.src}>
                  <div className="overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      width={800}
                      height={600}
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  {visual.caption && (
                    <figcaption className="mt-3 text-sm text-[#A0ACB8]">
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
            <section className="mt-20 rounded-2xl border border-[#40D99A]/15 bg-[#111C26] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <BookOpen className="text-[#40D99A]" size={23} />
                <h2 className="text-2xl font-semibold text-[#F4F7FA]">
                  Learning Outcomes
                </h2>
              </div>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {caseStudy.learningOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-sm leading-7 text-[#C4CDD5]"
                  >
                    <CheckCircle2
                      className="mt-1 shrink-0 text-[#40D99A]"
                      size={17}
                    />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>
          )}

        {/* Footer Navigation */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#40D99A] hover:text-[#F4F7FA]"
          >
            <ArrowLeft size={16} />
            Explore More Projects
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-sm text-[#A0ACB8] hover:text-[#40D99A]"
          >
            Discuss a Project
            <ArrowUpRight size={16} />
          </Link>
        </footer>
      </Container>
    </main>
  );
}
