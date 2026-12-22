
import {
  ArrowUpRight,
  Code2,
  Database,
  FileText,
  GitBranch,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/data/projects";
import { InteractiveCard } from "../ui/interactive-card";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

const visualConfig = {
  backend: {
    icon: Database,
    label: "BACKEND SYSTEM",
    code: "API / DATABASE",
  },
  automation: {
    icon: Workflow,
    label: "BUSINESS AUTOMATION",
    code: "WORKFLOW / INVENTORY",
  },
  productivity: {
    icon: FileText,
    label: "INTERNAL TOOL",
    code: "BUSINESS / PRODUCTIVITY",
  },
};

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  const visual = visualConfig[project.visualType];
  const Icon = visual.icon;

  return (
    <InteractiveCard className="h-full">
      <article
        className={`group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 ${featured ? "lg:grid lg:grid-cols-[1.05fr_0.95fr]" : ""
          }`}
      >
        {/* Project Visual */}
        <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-background">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-background/60" />

          <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
            <span className="text-xs font-medium tracking-[0.18em] text-primary">
              {visual.label}
            </span>

            <span className="rounded-full border border-border bg-surface/80 px-3 py-1 text-[10px] text-muted-foreground backdrop-blur-sm">
              {visual.code}
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
            <span className="text-xs text-foreground">
              PROJECT / {project.slug.toUpperCase()}
            </span>

            <Code2
              size={16}
              className="text-primary"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Project Information */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-primary">
              {project.category}
            </span>

            {featured && (
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-medium text-primary">
                FEATURED PROJECT
              </span>
            )}
          </div>

          <h3 className="mt-5 text-2xl font-semibold text-card-foreground">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            {project.subtitle}
          </p>

          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            {project.description}
          </p>

          {project.technologies.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}

          {project.highlights.length > 0 && (
            <ul className="mt-6 space-y-2">
              {project.highlights
                .slice(0, featured ? 6 : 3)
                .map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-border pt-6">
            <Link
              href={project.caseStudyUrl}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
            >
              Case Study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GitBranch size={16} aria-hidden="true" />
                GitHub
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Live Demo <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </InteractiveCard>
  );
}
