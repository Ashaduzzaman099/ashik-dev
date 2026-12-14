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
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111C26] p-7">
              <div>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#40D99A]/10 text-[#40D99A]">
                  <GraduationCap size={28} />
                </div>

                <p className="text-sm font-medium tracking-wider text-[#40D99A]">
                  {academicFoundation.shortName}
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[#F4F7FA]">
                  {academicFoundation.field}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A0ACB8]">
                  {academicFoundation.description}
                </p>
              </div>

              <div className="mt-10 space-y-3 border-t border-white/10 pt-5 text-sm">
                <p className="text-[#A0ACB8]">
                  Institution:{" "}
                  <span className="text-[#F4F7FA]">
                    {academicFoundation.institution}
                  </span>
                </p>
                <p className="text-[#A0ACB8]">
                  Graduation:{" "}
                  <span className="text-[#F4F7FA]">
                    {academicFoundation.graduation}
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111C26]/60 p-7">
              <p className="text-sm font-medium tracking-wider text-[#A0ACB8]">
                CORE KNOWLEDGE AREAS
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {academicFoundation.focusAreas.map((area, index) => {
                  const Icon = focusIcons[index % focusIcons.length];

                  return (
                    <div
                      key={area}
                      className="rounded-xl border border-white/10 bg-[#0B1118] p-5 transition-colors hover:border-[#40D99A]/40"
                    >
                      <Icon className="mb-4 text-[#40D99A]" size={22} />
                      <h3 className="text-sm font-medium text-[#F4F7FA]">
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