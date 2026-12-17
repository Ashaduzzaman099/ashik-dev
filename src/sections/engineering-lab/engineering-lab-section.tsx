
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Database,
  Layers3,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { InteractiveTerminal } from "@/components/terminal/interactive-terminal";
import { Reveal } from "@/components/ui/reveal";

import {
  engineeringLab,
  labStatusLabels,
} from "@/data/engineering-lab";

const categoryIcons = {
  "Backend Engineering": Layers3,
  "API Design": Code2,
  "Database Concepts": Database,
  "Development Principles": Workflow,
};

export default function EngineeringLabSection() {
  return (
    <Reveal>
      <section
        id="engineering-lab"
        aria-label="Engineering Lab and technical explorations"
        className="py-20 sm:py-24"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="ENGINEERING LAB"
            title="Exploring How Systems Work."
            description="A space for technical exploration, backend engineering concepts, database thinking, and practical software development principles."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {engineeringLab.map((entry, index) => {
              const Icon = categoryIcons[entry.category];

              return (
                <article
                  key={entry.title}
                  className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 text-primary">
                      <Icon size={23} aria-hidden="true" />
                    </div>

                    <span className="text-xs tabular-nums text-muted-foreground">
                      LAB / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-medium tracking-wider text-primary">
                    {entry.category.toUpperCase()}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold text-card-foreground">
                    {entry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {entry.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-border bg-muted px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-xs text-muted-foreground">
                      {labStatusLabels[entry.status]}
                    </span>

                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Continuous Learning */}
          <div className="mt-10 rounded-2xl border border-border bg-surface/70 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <BookOpen
                size={23}
                aria-hidden="true"
                className="mt-1 shrink-0 text-primary"
              />

              <div>
                <h3 className="text-lg font-semibold text-card-foreground">
                  Continuous Learning
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
                  Engineering is a continuous process of learning,
                  experimenting, building, and improving. I focus on
                  understanding the fundamentals and applying them to
                  practical software problems.
                </p>
              </div>
            </div>
          </div>

          <InteractiveTerminal />
        </Container>
      </section>
    </Reveal>
  );
}
