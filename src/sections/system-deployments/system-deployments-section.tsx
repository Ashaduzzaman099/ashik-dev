import ProjectCard from "@/components/projects/project-card";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";

export default function SystemDeploymentsSection() {
  const featuredProject = projects.find(
    (project) => project.slug === "eventhive",
  );

  const supportingProjects = projects.filter(
    (project) => project.slug !== "eventhive",
  );

  if (!featuredProject) return null;

  return (
    <Reveal>
      <section
        id="projects"
        aria-label="Featured projects and system deployments"
        className="py-20 sm:py-24"
      >
        <Container size="xl">
          <SectionHeading
            eyebrow="SYSTEM DEPLOYMENTS"
            title="Engineering Ideas Into Solutions."
            description="A selection of software systems and practical tools built around backend engineering, business automation, and real operational needs."
          />

          <div className="mt-12">
            <ProjectCard project={featuredProject} featured />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {supportingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Each project represents a practical approach to solving a
              technical or operational problem.
            </p>

            <span className="text-xs tracking-wider text-primary">
              03 SYSTEMS / FEATURED
            </span>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}