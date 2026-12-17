
import {
  ArrowUpRight,
  Boxes,
  Building2,
  ClipboardList,
  FileText,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { professionalExperience } from "@/data/professional-experience";

const responsibilityIcons = {
  inventory: Boxes,
  warehouse: Building2,
  invoices: FileText,
  dealers: Users,
  salary: Wallet,
  tools: Workflow,
} as const;

export function ProfessionalOperationsSection() {
  return (
    <Reveal>
      <section
        id="professional-operations"
        className="section-spacing"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="04 / PROFESSIONAL OPERATIONS"
            title="Understanding Business Beyond Code."
            description="Practical professional experience working with business operations, logistics, information management, and internal productivity workflows."
            align="left"
          />

          {/* Experience Timeline */}
          <div className="relative mt-12">
            <div className="absolute bottom-5 left-[7px] top-5 w-px bg-border" />

            <div className="relative pl-9">
              <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-accent bg-background" />

              <article className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        {professionalExperience.employmentType}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        {professionalExperience.period}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-bold text-primary">
                      {professionalExperience.role}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <Building2 size={16} aria-hidden="true" />
                      <span>{professionalExperience.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{professionalExperience.location}</span>
                    </div>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <ClipboardList size={24} aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-7 max-w-3xl text-sm leading-7 text-muted-foreground">
                  {professionalExperience.introduction}
                </p>

                {/* Operational Responsibilities */}
                <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {professionalExperience.responsibilities.map((item) => {
                    const Icon = responsibilityIcons[item.id];

                    return (
                      <div
                        key={item.id}
                        className="group rounded-xl border border-border bg-background/50 p-4 transition-colors hover:border-accent/50"
                      >
                        <Icon
                          size={21}
                          className="text-accent"
                          aria-hidden="true"
                        />

                        <h4 className="mt-4 text-sm font-semibold text-primary">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-xs leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>
            </div>
          </div>

          {/* Business + Technology Perspective */}
          <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Workflow size={23} aria-hidden="true" />
              </div>

              <div className="flex-1">
                <p className="font-mono text-xs text-accent">
                  BUSINESS × TECHNOLOGY
                </p>

                <h3 className="mt-3 font-heading text-xl font-semibold text-primary">
                  {professionalExperience.perspective.title}
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                  {professionalExperience.perspective.description}
                </p>
              </div>

              <ArrowUpRight
                size={20}
                className="hidden text-accent sm:block"
                aria-hidden="true"
              />
            </div>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
