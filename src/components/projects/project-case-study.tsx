import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import type { ProjectCaseStudy } from "@/data/project-case-studies";
import type { Project } from "@/data/projects";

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
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[#A0ACB8] transition-colors hover:text-[#40D99A]"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <header className="mt-12 max-w-4xl">
          <p className="text-sm font-medium tracking-[0.18em] text-[#40D99A]">
            {project.category.toUpperCase()}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#F4F7FA] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg text-[#A0ACB8]">
            {project.subtitle}
          </p>

          <p className="mt-7 max-w-3xl text-base leading-8 text-[#A0ACB8]">
            {caseStudy.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#40D99A] px-5 py-3 text-sm font-semibold text-[#0B1118] transition-colors hover:bg-[#65E6B0]"
              >
                <GitBranch size={17} />
                View Repository
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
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

        {caseStudy.technologies.length > 0 && (
          <section className="mt-16 border-y border-white/10 py-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[#A0ACB8]">
              TECHNOLOGY STACK
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {caseStudy.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-[#111C26] px-4 py-2 text-sm text-[#F4F7FA]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.18em] text-[#40D99A]">
              IMPLEMENTATION
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-[#F4F7FA] sm:text-3xl">
              What Was Built
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {caseStudy.sections.map((section, index) => (
              <article
                key={section.title}
                className="rounded-2xl border border-white/10 bg-[#111C26] p-6 sm:p-8"
              >
                <span className="text-xs font-medium text-[#40D99A]">
                  MODULE / {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-[#F4F7FA]">
                  {section.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#A0ACB8]">
                  {section.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-[#C4CDD5]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#40D99A]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#40D99A] hover:text-[#F4F7FA]"
          >
            <ArrowLeft size={16} />
            Explore More Projects
          </Link>
        </footer>
      </Container>
    </main>
  );
}