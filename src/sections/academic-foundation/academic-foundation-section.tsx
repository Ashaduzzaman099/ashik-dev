import { BookOpen, Code2, Database, GraduationCap } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { academicFoundation } from "@/data/academic";

const focusIcons = [BookOpen, Code2, Database];

export default function AcademicFoundationSection() {
  return (
    <Reveal>
      <section
        id="education"
        aria-labelledby="academic-foundation-heading"
        className="py-20 sm:py-24"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="ACADEMIC FOUNDATION"
            title="Where the Journey Began."
            description="A foundation in computer science that supports my journey in software engineering and practical problem-solving."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Academic Overview */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7">
              <div>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                  <GraduationCap size={28} aria-hidden="true" />
                </div>

                <p className="text-sm font-medium tracking-wider text-primary">
                  {academicFoundation.shortName}
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-card-foreground">
                  {academicFoundation.field}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {academicFoundation.description}
                </p>
              </div>

              <div className="mt-10 space-y-3 border-t border-border pt-5 text-sm">
                <p className="text-muted-foreground">
                  Institution:{" "}
                  <span className="font-medium text-card-foreground">
                    {academicFoundation.institution}
                  </span>
                </p>

                <p className="text-muted-foreground">
                  Graduation:{" "}
                  <span className="font-medium text-card-foreground">
                    {academicFoundation.graduation}
                  </span>
                </p>
              </div>
            </div>

            {/* Core Knowledge Areas */}
            <div className="rounded-2xl border border-border bg-surface/70 p-7">
              <p className="text-sm font-medium tracking-wider text-muted-foreground">
                CORE KNOWLEDGE AREAS
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {academicFoundation.focusAreas.map((area, index) => {
                  const Icon = focusIcons[index % focusIcons.length];

                  return (
                    <div
                      key={area}
                      className="rounded-xl border border-border bg-background p-5 transition-all duration-200 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
                    >
                      <Icon
                        className="mb-4 text-primary"
                        size={22}
                        aria-hidden="true"
                      />

                      <h3 className="text-sm font-medium text-foreground">
                        {area}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}