
import {
  Braces,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers3,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/ui/reveal";
import {
  skillStatusLabels,
  technicalSkillCategories,
  type SkillStatus,
} from "@/data/technical-skills";

const categoryIcons = [
  Code2,
  Braces,
  Database,
  GitBranch,
  Globe,
  Workflow,
];

const statusStyles: Record<SkillStatus, string> = {
  practical: "border-accent/30 bg-accent/10 text-accent",
  developing: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  learning: "border-border bg-background text-muted-foreground",
};

export function TechnicalArsenalSection() {
  return (
    <Reveal>
      <section
        id="technical-arsenal"
        className="section-spacing"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="03 / TECHNICAL ARSENAL"
            title="Tools Behind the Solutions."
            description="A growing technical toolkit developed through practical projects, engineering challenges, and continuous learning."
            align="left"
          />

          {/* Status Legend */}
          <div className="mt-8 flex flex-wrap gap-3">
            {(
              Object.entries(skillStatusLabels) as [
                SkillStatus,
                string,
              ][]
            ).map(([status, label]) => (
              <span
                key={status}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium ${statusStyles[status]}`}
              >
                {label}
              </span>
            ))}
          </div>

          {/* Skill Categories */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technicalSkillCategories.map((category, index) => {
              const Icon = categoryIcons[index] ?? Layers3;

              return (
                <article
                  key={category.id}
                  className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon size={21} aria-hidden="true" />
                    </div>

                    <div>
                      <p className="font-mono text-xs text-accent">
                        CATEGORY / 0{index + 1}
                      </p>
                      <h3 className="mt-1 font-heading text-base font-semibold text-primary">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 min-h-10 text-sm leading-5 text-muted-foreground">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`rounded-md border px-2.5 py-2 ${statusStyles[skill.status]}`}
                        title={skillStatusLabels[skill.status]}
                      >
                        <span className="text-xs font-medium">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-surface p-5">
            <Layers3
              size={20}
              className="mt-0.5 shrink-0 text-accent"
              aria-hidden="true"
            />

            <p className="text-sm leading-7 text-muted-foreground">
              Technical capabilities are presented according to practical
              project work and current learning progress. No arbitrary
              skill percentages or unsupported expertise claims.
            </p>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
