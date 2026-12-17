
import { ArrowUpRight, BrainCircuit, Code2, Workflow } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { engineerProfile } from "@/data/profile";

const icons = [BrainCircuit, Code2, Workflow];

export function EngineerProfileSection() {
  return (
    <Reveal>
      <section
        id="profile"
        aria-labelledby="engineer-profile-heading"
        className="section-spacing"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="02 / ENGINEER PROFILE"
            title="Engineering with a Business Perspective."
            description="A combination of computer science education, practical business understanding, and a growing passion for software engineering."
            align="left"
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* Professional Narrative */}
            <div>
              <p className="text-lg leading-8 text-primary">
                {engineerProfile.introduction}
              </p>

              <p className="mt-6 leading-8 text-muted-foreground">
                {engineerProfile.approach}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {engineerProfile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Professional Attributes */}
            <div className="space-y-4">
              {engineerProfile.strengths.map((item, index) => {
                const Icon = icons[index];

                return (
                  <article
                    key={item.title}
                    className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon size={21} aria-hidden="true" />
                      </div>

                      <div>
                        <h3 className="font-heading font-semibold text-primary">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
            <ArrowUpRight size={17} className="text-accent" />
            <p className="text-sm text-muted-foreground">
              Focused on building useful technology through continuous learning
              and practical implementation.
            </p>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
